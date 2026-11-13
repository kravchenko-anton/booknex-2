import type { EbookOutputChaptersInner } from '../../../shared/api-client'

export interface ParsedEpubResult {
	file: string
	chapters: EbookOutputChaptersInner[]
}

export interface ParseEpubOptions {
	title?: string
	pictureUrl?: string
}

interface ZipCentralEntry {
	name: string
	compressionMethod: number
	compressedSize: number
	uncompressedSize: number
	localHeaderOffset: number
}

interface ManifestItem {
	id: string
	href: string
	mediaType: string
	properties: string[]
}

interface TocEntry {
	label: string
	targetPath: string
	fragment?: string
	depth: number
}

const BASE64_ALPHABET =
	'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
const BASE64_LOOKUP = (() => {
	const table = new Int16Array(256)
	table.fill(-1)
	for (let i = 0; i < BASE64_ALPHABET.length; i++) {
		table[BASE64_ALPHABET.charCodeAt(i)] = i
	}
	table['-'.charCodeAt(0)] = 62
	table['_'.charCodeAt(0)] = 63
	return table
})()

export function base64ToBytes(base64: string): Uint8Array {
	const cleaned = base64.replace(/[^A-Za-z0-9+/=_-]/g, '')
	if (!cleaned) return new Uint8Array(0)

	let pad = 0
	if (cleaned.endsWith('==')) pad = 2
	else if (cleaned.endsWith('=')) pad = 1

	const outLen = Math.max(0, Math.floor((cleaned.length * 3) / 4) - pad)
	const out = new Uint8Array(outLen)
	let outIndex = 0

	for (let i = 0; i < cleaned.length; i += 4) {
		const c0 = BASE64_LOOKUP[cleaned.charCodeAt(i)] ?? -1
		const c1 = BASE64_LOOKUP[cleaned.charCodeAt(i + 1)] ?? -1
		const ch2 = cleaned.charAt(i + 2)
		const ch3 = cleaned.charAt(i + 3)
		const c2 =
			ch2 === '=' || !ch2 ? 0 : (BASE64_LOOKUP[cleaned.charCodeAt(i + 2)] ?? 0)
		const c3 =
			ch3 === '=' || !ch3 ? 0 : (BASE64_LOOKUP[cleaned.charCodeAt(i + 3)] ?? 0)

		if (c0 < 0 || c1 < 0) continue
		const triple = (c0 << 18) | (c1 << 12) | (c2 << 6) | c3

		if (outIndex < outLen) out[outIndex++] = (triple >> 16) & 0xff
		if (ch2 !== '=' && outIndex < outLen) out[outIndex++] = (triple >> 8) & 0xff
		if (ch3 !== '=' && outIndex < outLen) out[outIndex++] = triple & 0xff
	}

	return outIndex === outLen ? out : out.subarray(0, outIndex)
}

export function bytesToBase64(bytes: Uint8Array): string {
	let result = ''
	const len = bytes.length
	for (let i = 0; i < len; i += 3) {
		const b0 = bytes[i]!
		const hasB1 = i + 1 < len
		const hasB2 = i + 2 < len
		const b1 = hasB1 ? bytes[i + 1]! : 0
		const b2 = hasB2 ? bytes[i + 2]! : 0
		const triple = (b0 << 16) | (b1 << 8) | b2

		result += BASE64_ALPHABET[(triple >> 18) & 0x3f]
		result += BASE64_ALPHABET[(triple >> 12) & 0x3f]
		result += hasB1 ? BASE64_ALPHABET[(triple >> 6) & 0x3f] : '='
		result += hasB2 ? BASE64_ALPHABET[triple & 0x3f] : '='
	}
	return result
}

export function decodeUtf8(bytes: Uint8Array): string {
	if (typeof TextDecoder !== 'undefined') {
		try {
			return new TextDecoder('utf-8').decode(bytes)
		} catch {
			// Fallback to pure JS UTF-8 decoder below
		}
	}

	let out = ''
	let i = 0
	while (i < bytes.length) {
		const b0 = bytes[i++]!
		if (b0 < 0x80) {
			out += String.fromCharCode(b0)
		} else if (b0 < 0xe0) {
			const b1 = bytes[i++] ?? 0
			out += String.fromCharCode(((b0 & 0x1f) << 6) | (b1 & 0x3f))
		} else if (b0 < 0xf0) {
			const b1 = bytes[i++] ?? 0
			const b2 = bytes[i++] ?? 0
			out += String.fromCharCode(
				((b0 & 0x0f) << 12) | ((b1 & 0x3f) << 6) | (b2 & 0x3f)
			)
		} else {
			const b1 = bytes[i++] ?? 0
			const b2 = bytes[i++] ?? 0
			const b3 = bytes[i++] ?? 0
			const cp =
				(((b0 & 0x07) << 18) |
					((b1 & 0x3f) << 12) |
					((b2 & 0x3f) << 6) |
					(b3 & 0x3f)) -
				0x10000
			out += String.fromCharCode(0xd800 + (cp >> 10), 0xdc00 + (cp & 0x3ff))
		}
	}
	return out
}

// Pure-TypeScript RFC 1951 raw DEFLATE decompressor.
const CL_ORDER = [
	16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15
]
const LEN_BASE = [
	3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67,
	83, 99, 115, 131, 163, 195, 227, 258
]
const LEN_EXTRA = [
	0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5,
	5, 5, 0
]
const DIST_BASE = [
	1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769,
	1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577
]
const DIST_EXTRA = [
	0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11,
	11, 12, 12, 13, 13
]

interface HuffmanTree {
	counts: Int32Array
	symbols: Int32Array
}

function buildHuffmanTree(lengths: Uint8Array): HuffmanTree {
	const maxBits = 15
	const counts = new Int32Array(maxBits + 1)
	for (let i = 0; i < lengths.length; i++) {
		const len = lengths[i]!
		if (len > 0) counts[len] = (counts[len] ?? 0) + 1
	}

	const offsets = new Int32Array(maxBits + 1)
	let total = 0
	for (let bits = 1; bits <= maxBits; bits++) {
		offsets[bits] = total
		total += counts[bits] ?? 0
	}

	const symbols = new Int32Array(total)
	for (let sym = 0; sym < lengths.length; sym++) {
		const len = lengths[sym]!
		if (len > 0) {
			const idx = offsets[len]!
			symbols[idx] = sym
			offsets[len] = idx + 1
		}
	}

	return { counts, symbols }
}

const FIXED_LIT_TREE = (() => {
	const lengths = new Uint8Array(288)
	for (let i = 0; i <= 143; i++) lengths[i] = 8
	for (let i = 144; i <= 255; i++) lengths[i] = 9
	for (let i = 256; i <= 279; i++) lengths[i] = 7
	for (let i = 280; i <= 287; i++) lengths[i] = 8
	return buildHuffmanTree(lengths)
})()

const FIXED_DIST_TREE = (() => {
	const lengths = new Uint8Array(32)
	lengths.fill(5)
	return buildHuffmanTree(lengths)
})()

export function inflateRaw(
	compressed: Uint8Array,
	expectedSize = 0
): Uint8Array {
	let bytePos = 0
	let bitBuf = 0
	let bitCount = 0

	const ensureBits = (count: number) => {
		while (bitCount < count) {
			const nextByte = bytePos < compressed.length ? compressed[bytePos++]! : 0
			bitBuf |= nextByte << bitCount
			bitCount += 8
		}
	}

	const readBits = (count: number): number => {
		if (count === 0) return 0
		ensureBits(count)
		const val = bitBuf & ((1 << count) - 1)
		bitBuf >>>= count
		bitCount -= count
		return val
	}

	const alignToByte = () => {
		bitBuf = 0
		bitCount = 0
	}

	const decodeSymbol = (tree: HuffmanTree): number => {
		let code = 0
		let first = 0
		let index = 0
		for (let len = 1; len <= 15; len++) {
			code |= readBits(1)
			const count = tree.counts[len] ?? 0
			if (code - count < first) {
				return tree.symbols[index + (code - first)]!
			}
			index += count
			first += count
			first <<= 1
			code <<= 1
		}
		throw new Error('Invalid Huffman symbol in EPUB deflate stream')
	}

	let out = new Uint8Array(expectedSize > 0 ? expectedSize : 8192)
	let outPos = 0

	const ensureCapacity = (needed: number) => {
		if (outPos + needed <= out.length) return
		let nextLen = out.length * 2
		while (nextLen < outPos + needed) nextLen *= 2
		const next = new Uint8Array(nextLen)
		next.set(out.subarray(0, outPos))
		out = next
	}

	let bfinal = 0
	do {
		bfinal = readBits(1)
		const btype = readBits(2)

		if (btype === 0) {
			alignToByte()
			if (bytePos + 4 > compressed.length) {
				throw new Error('Unexpected end of stored deflate block')
			}
			const len = compressed[bytePos]! | (compressed[bytePos + 1]! << 8)
			const nlen = compressed[bytePos + 2]! | (compressed[bytePos + 3]! << 8)
			bytePos += 4
			if ((len ^ 0xffff) !== nlen) {
				throw new Error('Corrupt stored deflate block length')
			}
			ensureCapacity(len)
			out.set(compressed.subarray(bytePos, bytePos + len), outPos)
			outPos += len
			bytePos += len
			continue
		}

		if (btype === 3) {
			throw new Error('Unsupported deflate block type')
		}

		let litTree = FIXED_LIT_TREE
		let distTree = FIXED_DIST_TREE

		if (btype === 2) {
			const hlit = readBits(5) + 257
			const hdist = readBits(5) + 1
			const hclen = readBits(4) + 4

			const clLengths = new Uint8Array(19)
			for (let i = 0; i < hclen; i++) {
				clLengths[CL_ORDER[i]!] = readBits(3)
			}
			const clTree = buildHuffmanTree(clLengths)

			const totalLengths = hlit + hdist
			const allLengths = new Uint8Array(totalLengths)
			let idx = 0
			while (idx < totalLengths) {
				const sym = decodeSymbol(clTree)
				if (sym < 16) {
					allLengths[idx++] = sym
				} else if (sym === 16) {
					const prev = idx > 0 ? allLengths[idx - 1]! : 0
					const repeat = 3 + readBits(2)
					for (let r = 0; r < repeat && idx < totalLengths; r++) {
						allLengths[idx++] = prev
					}
				} else if (sym === 17) {
					const repeat = 3 + readBits(3)
					idx = Math.min(totalLengths, idx + repeat)
				} else {
					const repeat = 11 + readBits(7)
					idx = Math.min(totalLengths, idx + repeat)
				}
			}

			litTree = buildHuffmanTree(allLengths.subarray(0, hlit))
			distTree = buildHuffmanTree(allLengths.subarray(hlit))
		}

		while (true) {
			const sym = decodeSymbol(litTree)
			if (sym < 256) {
				ensureCapacity(1)
				out[outPos++] = sym
			} else if (sym === 256) {
				break
			} else {
				const lenIndex = sym - 257
				const length =
					(LEN_BASE[lenIndex] ?? 0) + readBits(LEN_EXTRA[lenIndex] ?? 0)
				const distSym = decodeSymbol(distTree)
				const distance =
					(DIST_BASE[distSym] ?? 1) + readBits(DIST_EXTRA[distSym] ?? 0)
				if (distance > outPos) {
					throw new Error('Invalid deflate back-reference distance')
				}
				ensureCapacity(length)
				for (let i = 0; i < length; i++) {
					out[outPos] = out[outPos - distance]!
					outPos++
				}
			}
		}
	} while (bfinal === 0)

	return out.subarray(0, outPos)
}

function readUint16LE(bytes: Uint8Array, offset: number): number {
	return (bytes[offset] ?? 0) | ((bytes[offset + 1] ?? 0) << 8)
}

function readUint32LE(bytes: Uint8Array, offset: number): number {
	return (
		((bytes[offset] ?? 0) |
			((bytes[offset + 1] ?? 0) << 8) |
			((bytes[offset + 2] ?? 0) << 16) |
			((bytes[offset + 3] ?? 0) << 24)) >>>
		0
	)
}

function parseZipArchive(bytes: Uint8Array) {
	const minOffset = Math.max(0, bytes.length - 65557)
	let eocdOffset = -1
	for (let i = bytes.length - 22; i >= minOffset; i--) {
		if (readUint32LE(bytes, i) === 0x06054b50) {
			eocdOffset = i
			break
		}
	}
	if (eocdOffset < 0) {
		throw new Error('Invalid EPUB: ZIP end of central directory not found')
	}

	const totalEntries = readUint16LE(bytes, eocdOffset + 10)
	const centralDirOffset = readUint32LE(bytes, eocdOffset + 16)

	const entries: ZipCentralEntry[] = []
	const byExactName = new Map<string, ZipCentralEntry>()
	const byLowerName = new Map<string, ZipCentralEntry>()
	const byBaseName = new Map<string, ZipCentralEntry[]>()

	let cursor = centralDirOffset
	for (let i = 0; i < totalEntries && cursor + 46 <= bytes.length; i++) {
		if (readUint32LE(bytes, cursor) !== 0x02014b50) break
		const compressionMethod = readUint16LE(bytes, cursor + 10)
		const compressedSize = readUint32LE(bytes, cursor + 20)
		const uncompressedSize = readUint32LE(bytes, cursor + 24)
		const nameLen = readUint16LE(bytes, cursor + 28)
		const extraLen = readUint16LE(bytes, cursor + 30)
		const commentLen = readUint16LE(bytes, cursor + 32)
		const localHeaderOffset = readUint32LE(bytes, cursor + 42)

		const nameBytes = bytes.subarray(cursor + 46, cursor + 46 + nameLen)
		const name = normalizeZipPath(decodeUtf8(nameBytes))
		const entry: ZipCentralEntry = {
			name,
			compressionMethod,
			compressedSize,
			uncompressedSize,
			localHeaderOffset
		}
		entries.push(entry)
		byExactName.set(name, entry)
		byLowerName.set(name.toLowerCase(), entry)

		const baseName = name.split('/').pop()?.toLowerCase()
		if (baseName) {
			const bucket = byBaseName.get(baseName) ?? []
			bucket.push(entry)
			byBaseName.set(baseName, bucket)
		}

		cursor += 46 + nameLen + extraLen + commentLen
	}

	const findEntry = (targetPath: string): ZipCentralEntry | undefined => {
		const normalized = normalizeZipPath(targetPath)
		const direct =
			byExactName.get(normalized) ?? byLowerName.get(normalized.toLowerCase())
		if (direct) return direct

		try {
			const decoded = normalizeZipPath(decodeURIComponent(normalized))
			const decodedMatch =
				byExactName.get(decoded) ?? byLowerName.get(decoded.toLowerCase())
			if (decodedMatch) return decodedMatch
		} catch {
			// Ignore malformed URI components
		}

		const baseName = normalized.split('/').pop()?.toLowerCase()
		if (baseName) {
			const candidates = byBaseName.get(baseName)
			if (candidates && candidates.length === 1) {
				return candidates[0]
			}
		}

		return undefined
	}

	const readEntryBytes = (
		targetPath: string
	): { path: string; data: Uint8Array } | null => {
		const entry = findEntry(targetPath)
		if (!entry) return null
		const offset = entry.localHeaderOffset
		if (
			offset + 30 > bytes.length ||
			readUint32LE(bytes, offset) !== 0x04034b50
		) {
			return null
		}
		const localNameLen = readUint16LE(bytes, offset + 26)
		const localExtraLen = readUint16LE(bytes, offset + 28)
		const dataStart = offset + 30 + localNameLen + localExtraLen
		const compressed = bytes.subarray(
			dataStart,
			dataStart + entry.compressedSize
		)
		if (entry.compressionMethod === 0) {
			return { path: entry.name, data: compressed }
		}
		if (entry.compressionMethod === 8) {
			return {
				path: entry.name,
				data: inflateRaw(compressed, entry.uncompressedSize)
			}
		}
		return null
	}

	return {
		entries,
		readEntryBytes,
		readEntryText: (targetPath: string) => {
			const found = readEntryBytes(targetPath)
			return found ? decodeUtf8(found.data) : null
		}
	}
}

function normalizeZipPath(rawPath: string): string {
	const cleaned = rawPath.replaceAll('\\', '/').replace(/^\/+/, '')
	const parts: string[] = []
	for (const segment of cleaned.split('/')) {
		if (!segment || segment === '.') continue
		if (segment === '..') {
			if (parts.length > 0) parts.pop()
		} else {
			parts.push(segment)
		}
	}
	return parts.join('/')
}

function dirname(filePath: string): string {
	const idx = filePath.lastIndexOf('/')
	return idx === -1 ? '' : filePath.slice(0, idx)
}

function resolveHrefWithFragment(
	baseDir: string,
	rawHref: string
): { path: string; fragment?: string } {
	const trimmed = rawHref.trim()
	const hashIndex = trimmed.indexOf('#')
	const pathPart = hashIndex === -1 ? trimmed : trimmed.slice(0, hashIndex)
	const rawFragment =
		hashIndex === -1 ? undefined : trimmed.slice(hashIndex + 1)

	const cleanPath = pathPart.split('?')[0] ?? ''
	const decodedPath = (() => {
		try {
			return decodeURIComponent(cleanPath)
		} catch {
			return cleanPath
		}
	})()
	const resolvedPath = decodedPath
		? decodedPath.startsWith('/')
			? normalizeZipPath(decodedPath)
			: normalizeZipPath(baseDir ? `${baseDir}/${decodedPath}` : decodedPath)
		: ''

	const fragment = rawFragment
		? (() => {
				try {
					return decodeURIComponent(rawFragment).trim()
				} catch {
					return rawFragment.trim()
				}
			})()
		: undefined

	return {
		path: resolvedPath,
		fragment: fragment || undefined
	}
}

function decodeEntities(text: string): string {
	return text
		.replace(/&nbsp;/gi, ' ')
		.replace(/&amp;/gi, '&')
		.replace(/&lt;/gi, '<')
		.replace(/&gt;/gi, '>')
		.replace(/&quot;/gi, '"')
		.replace(/&#39;|&apos;/gi, "'")
		.replace(/&#(\d+);/g, (_, code) => {
			const n = Number.parseInt(code, 10)
			return Number.isFinite(n) ? String.fromCodePoint(n) : _
		})
		.replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
			const n = Number.parseInt(hex, 16)
			return Number.isFinite(n) ? String.fromCodePoint(n) : _
		})
}

function escapeHtml(text: string): string {
	return text
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
}

function parseAttributes(tagSource: string): Record<string, string> {
	const attrs: Record<string, string> = {}
	const attrRegex =
		/([A-Za-z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g
	let match: RegExpExecArray | null
	while ((match = attrRegex.exec(tagSource)) !== null) {
		const rawName = match[1]!.toLowerCase()
		const val = decodeEntities(match[2] ?? match[3] ?? match[4] ?? '')
		attrs[rawName] = val
		const colonIdx = rawName.indexOf(':')
		if (colonIdx !== -1) {
			const localName = rawName.slice(colonIdx + 1)
			if (!(localName in attrs)) attrs[localName] = val
		}
	}
	return attrs
}

function stripTags(html: string): string {
	return decodeEntities(html.replace(/<[^>]+>/g, ' '))
		.replace(/\s+/g, ' ')
		.trim()
}

function guessAssetMimeType(path: string, manifestMime?: string): string {
	if (manifestMime && !manifestMime.includes('octet-stream')) {
		return manifestMime
	}
	const ext = path.split('.').pop()?.toLowerCase()
	if (ext === 'png') return 'image/png'
	if (ext === 'gif') return 'image/gif'
	if (ext === 'webp') return 'image/webp'
	if (ext === 'svg') return 'image/svg+xml'
	if (ext === 'woff2') return 'font/woff2'
	if (ext === 'woff') return 'font/woff'
	if (ext === 'ttf') return 'font/ttf'
	if (ext === 'otf') return 'font/otf'
	return 'image/jpeg'
}

const NON_VOID_XHTML_TAGS =
	'a|b|blockquote|cite|code|dd|div|dl|dt|em|figcaption|figure|h[1-6]|i|li|ol|p|pre|q|section|small|span|strong|sub|sup|title|u|ul'

function scopeSelector(selector: string, scopeSelectorName: string): string {
	const trimmed = selector.trim()
	if (!trimmed) return ''
	if (trimmed.startsWith(scopeSelectorName)) return trimmed
	if (/^(?:html|body|:root)(?=$|[\s.:#\[>+~])/i.test(trimmed)) {
		return trimmed.replace(/^(?:html|body|:root)/i, scopeSelectorName)
	}
	return `${scopeSelectorName} ${trimmed}`
}

function scopeCssToContainer(css: string, scopeSelectorName: string): string {
	const cleaned = css
		.replace(/\/\*[\s\S]*?\*\//g, '')
		.replace(/@charset\s+[^;]+;/gi, '')
		.replace(/@namespace\s+[^;]+;/gi, '')
		.replace(/@import\s+[^;]+;/gi, '')

	let output = ''
	let cursor = 0
	const len = cleaned.length

	const findMatchingBrace = (openIndex: number): number => {
		let depth = 0
		for (let i = openIndex; i < len; i++) {
			const ch = cleaned[i]
			if (ch === '{') depth += 1
			else if (ch === '}') {
				depth -= 1
				if (depth === 0) return i
			}
		}
		return -1
	}

	while (cursor < len) {
		const braceIndex = cleaned.indexOf('{', cursor)
		if (braceIndex === -1) break

		const prelude = cleaned.slice(cursor, braceIndex).trim()
		const closeIndex = findMatchingBrace(braceIndex)
		if (closeIndex === -1) break

		const body = cleaned.slice(braceIndex + 1, closeIndex)
		cursor = closeIndex + 1

		if (!prelude) continue

		if (prelude.startsWith('@')) {
			const lowerPrelude = prelude.toLowerCase()
			if (lowerPrelude.startsWith('@page')) {
				continue
			}
			if (
				lowerPrelude.startsWith('@font-face') ||
				lowerPrelude.startsWith('@keyframes') ||
				lowerPrelude.startsWith('@-webkit-keyframes')
			) {
				output += `${prelude}{${body}}\n`
				continue
			}
			const scopedInner = scopeCssToContainer(body, scopeSelectorName)
			if (scopedInner.trim()) {
				output += `${prelude}{\n${scopedInner}}\n`
			}
			continue
		}

		const touchesRootSelector = prelude
			.split(',')
			.some(sel => /^(?:html|body|:root)(?=$|[\s.:#\[>+~])/i.test(sel.trim()))

		let safeBody = body.replace(/\bposition\s*:\s*fixed\b[^;]*(?:;|$)/gi, '')
		if (touchesRootSelector) {
			safeBody = safeBody
				.replace(/\boverflow(?:-[xy])?\s*:\s*(?:hidden|scroll|auto)\b[^;]*(?:;|$)/gi, '')
				.replace(/\b(?:min-|max-)?height\s*:\s*100(?:%|vh|dvh|svh|lvh)\b[^;]*(?:;|$)/gi, '')
		}
		safeBody = safeBody.trim()
		if (!safeBody) continue

		const scopedSelectors = prelude
			.split(',')
			.map(sel => scopeSelector(sel, scopeSelectorName))
			.filter(Boolean)
			.join(', ')

		if (scopedSelectors) {
			output += `${scopedSelectors}{${safeBody}}\n`
		}
	}

	return output
}

function rewriteCssUrls(
	css: string,
	cssDir: string,
	resolveAssetUri: (rawSrc: string, primaryDir: string) => string | null
): string {
	return css.replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)/gi, (full, dq, sq, bare) => {
		const rawUrl = (dq ?? sq ?? bare ?? '').trim()
		if (!rawUrl) return full
		const dataUri = resolveAssetUri(rawUrl, cssDir)
		return dataUri ? `url("${dataUri}")` : full
	})
}

function parseNavTocEntries(navXhtml: string, navDir: string): TocEntry[] {
	const tocNavMatch =
		navXhtml.match(
			/<nav\b[^>]*\b(?:epub:)?type\s*=\s*["'][^"']*\btoc\b[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i
		) || navXhtml.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i)
	const scope = tocNavMatch ? tocNavMatch[1]! : navXhtml

	const entries: TocEntry[] = []
	const seen = new Set<string>()
	let olDepth = -1

	const tokenRegex = /<\/?(?:ol|ul)\b[^>]*>|<a\b([^>]*?)>([\s\S]*?)<\/a>/gi
	let match: RegExpExecArray | null
	while ((match = tokenRegex.exec(scope)) !== null) {
		const tag = match[0]!.toLowerCase()
		if (tag.startsWith('<ol') || tag.startsWith('<ul')) {
			olDepth += 1
			continue
		}
		if (tag.startsWith('</ol') || tag.startsWith('</ul')) {
			olDepth = Math.max(-1, olDepth - 1)
			continue
		}
		const attrs = parseAttributes(match[1] ?? '')
		const label = stripTags(match[2] ?? '')
		if (!label || !attrs.href) continue
		const resolved = resolveHrefWithFragment(navDir, attrs.href)
		if (!resolved.path) continue
		const key = `${resolved.path.toLowerCase()}#${resolved.fragment ?? ''}`
		if (seen.has(key)) continue
		seen.add(key)
		entries.push({
			label,
			targetPath: resolved.path,
			fragment: resolved.fragment,
			depth: Math.max(0, olDepth)
		})
	}

	return entries
}

function parseNcxTocEntries(ncxXml: string, ncxDir: string): TocEntry[] {
	const entries: TocEntry[] = []
	const seen = new Set<string>()

	const navMapMatch = ncxXml.match(
		/<(?:[\w-]+:)?navMap\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?navMap>/i
	)
	const scope = navMapMatch ? navMapMatch[1]! : ncxXml

	const pointDepths: Array<{ label?: string; src?: string; depth: number }> = []
	const stack: number[] = []
	const tokenRegex =
		/<(?:[\w-]+:)?navPoint\b[^>]*>|<\/(?:[\w-]+:)?navPoint>|<(?:[\w-]+:)?text\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?text>|<(?:[\w-]+:)?content\b([^>]*?)\/?>/gi
	let match: RegExpExecArray | null
	while ((match = tokenRegex.exec(scope)) !== null) {
		const full = match[0]!
		if (/^<(?:[\w-]+:)?navPoint\b/i.test(full)) {
			const idx = pointDepths.length
			pointDepths.push({ depth: stack.length })
			stack.push(idx)
		} else if (/^<\/(?:[\w-]+:)?navPoint/i.test(full)) {
			stack.pop()
		} else if (match[1] !== undefined) {
			const topIdx = stack[stack.length - 1]
			if (topIdx !== undefined && !pointDepths[topIdx]!.label) {
				pointDepths[topIdx]!.label = stripTags(match[1])
			}
		} else if (match[2] !== undefined) {
			const topIdx = stack[stack.length - 1]
			if (topIdx !== undefined && !pointDepths[topIdx]!.src) {
				const attrs = parseAttributes(match[2])
				pointDepths[topIdx]!.src = attrs.src
			}
		}
	}

	for (const point of pointDepths) {
		if (!point.label || !point.src) continue
		const resolved = resolveHrefWithFragment(ncxDir, point.src)
		if (!resolved.path) continue
		const key = `${resolved.path.toLowerCase()}#${resolved.fragment ?? ''}`
		if (seen.has(key)) continue
		seen.add(key)
		entries.push({
			label: point.label,
			targetPath: resolved.path,
			fragment: resolved.fragment,
			depth: point.depth
		})
	}

	return entries
}

function extractHeadingTitle(html: string): string {
	const match = html.match(/<(?:h1|h2|h3)\b[^>]*>([\s\S]*?)<\/(?:h1|h2|h3)>/i)
	if (!match) return ''
	return stripTags(match[1]!)
}

export function parseEpubToReaderHtml(
	epubBytes: Uint8Array,
	options: ParseEpubOptions = {}
): ParsedEpubResult {
	const archive = parseZipArchive(epubBytes)

	const containerXml = archive.readEntryText('META-INF/container.xml')
	let opfPath = ''
	if (containerXml) {
		const rootfileMatch = containerXml.match(/<rootfile\b([^>]*?)\/?>/i)
		if (rootfileMatch) {
			opfPath = normalizeZipPath(
				parseAttributes(rootfileMatch[1]!)['full-path'] || ''
			)
		}
	}
	if (!opfPath) {
		opfPath =
			archive.entries.find(e => e.name.toLowerCase().endsWith('.opf'))?.name || ''
	}
	if (!opfPath) {
		throw new Error('Invalid EPUB: OPF package file not found')
	}

	const opfXml = archive.readEntryText(opfPath)
	if (!opfXml) {
		throw new Error(`Invalid EPUB: failed to read ${opfPath}`)
	}

	const opfDir = dirname(opfPath)
	const titleMatch = opfXml.match(
		/<(?:[\w-]+:)?title\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?title>/i
	)
	const bookTitle = (
		options.title ||
		(titleMatch ? stripTags(titleMatch[1]!) : '') ||
		'Untitled book'
	).trim()

	const manifest = new Map<string, ManifestItem>()
	const mimeByPath = new Map<string, string>()

	const manifestBlock =
		opfXml.match(
			/<(?:[\w-]+:)?manifest\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?manifest>/i
		)?.[1] || opfXml
	for (const match of manifestBlock.matchAll(
		/<(?:[\w-]+:)?item\b([^>]*?)(?:\/>|>[\s\S]*?<\/(?:[\w-]+:)?item>)/gi
	)) {
		const attrs = parseAttributes(match[1]!)
		if (!attrs.id || !attrs.href) continue
		const resolvedHref = resolveHrefWithFragment(opfDir, attrs.href).path
		const mediaType = (attrs['media-type'] || '').toLowerCase()
		const properties = (attrs.properties || '')
			.split(/\s+/)
			.map(p => p.trim().toLowerCase())
			.filter(Boolean)
		manifest.set(attrs.id, {
			id: attrs.id,
			href: resolvedHref,
			mediaType,
			properties
		})
		mimeByPath.set(resolvedHref.toLowerCase(), mediaType)
	}

	const spineMatch = opfXml.match(
		/<(?:[\w-]+:)?spine\b([^>]*)>([\s\S]*?)<\/(?:[\w-]+:)?spine>/i
	)
	const spineAttrs = spineMatch ? parseAttributes(spineMatch[1]!) : {}
	const spineBody = spineMatch?.[2] || ''

	const spineItems: ManifestItem[] = []
	for (const match of spineBody.matchAll(
		/<(?:[\w-]+:)?itemref\b([^>]*?)\/?>/gi
	)) {
		const attrs = parseAttributes(match[1]!)
		if (!attrs.idref) continue
		const item = manifest.get(attrs.idref)
		if (item) spineItems.push(item)
	}

	if (spineItems.length === 0) {
		for (const item of manifest.values()) {
			if (
				item.mediaType === 'application/xhtml+xml' ||
				item.mediaType === 'text/html'
			) {
				spineItems.push(item)
			}
		}
	}

	let tocEntries: TocEntry[] = []
	const navItem = [...manifest.values()].find(item =>
		item.properties.includes('nav')
	)
	if (navItem) {
		const navXhtml = archive.readEntryText(navItem.href)
		if (navXhtml) tocEntries = parseNavTocEntries(navXhtml, dirname(navItem.href))
	}

	if (tocEntries.length === 0) {
		const ncxItem =
			(spineAttrs.toc ? manifest.get(spineAttrs.toc) : undefined) ||
			[...manifest.values()].find(
				item =>
					item.mediaType === 'application/x-dtbncx+xml' ||
					item.href.toLowerCase().endsWith('.ncx')
			)
		if (ncxItem) {
			const ncxXml = archive.readEntryText(ncxItem.href)
			if (ncxXml) tocEntries = parseNcxTocEntries(ncxXml, dirname(ncxItem.href))
		}
	}

	const rawSpineChapters = spineItems
		.map(item => ({
			item,
			rawHtml: archive.readEntryText(item.href) || ''
		}))
		.filter(({ rawHtml }) => rawHtml.trim().length > 0)

	const assetDataUriCache = new Map<string, string>()
	const resolveAssetDataUri = (
		rawSrc: string,
		primaryDir: string
	): string | null => {
		const trimmed = rawSrc.trim()
		if (!trimmed) return null
		if (
			trimmed.startsWith('data:') ||
			trimmed.startsWith('http://') ||
			trimmed.startsWith('https://')
		) {
			return trimmed
		}

		const candidates = [
			resolveHrefWithFragment(primaryDir, trimmed).path,
			resolveHrefWithFragment(opfDir, trimmed).path,
			resolveHrefWithFragment('', trimmed).path
		].filter(Boolean)

		for (const candidatePath of candidates) {
			const cached = assetDataUriCache.get(candidatePath.toLowerCase())
			if (cached) return cached

			const found = archive.readEntryBytes(candidatePath)
			if (!found) continue

			const mimeType = guessAssetMimeType(
				found.path,
				mimeByPath.get(found.path.toLowerCase()) ??
					mimeByPath.get(candidatePath.toLowerCase())
			)
			const dataUri = `data:${mimeType};base64,${bytesToBase64(found.data)}`
			assetDataUriCache.set(candidatePath.toLowerCase(), dataUri)
			assetDataUriCache.set(found.path.toLowerCase(), dataUri)
			return dataUri
		}

		return null
	}

	const tocLabelsByPath = new Map<string, TocEntry[]>()
	for (const entry of tocEntries) {
		const key = entry.targetPath.toLowerCase()
		const list = tocLabelsByPath.get(key) ?? []
		list.push(entry)
		tocLabelsByPath.set(key, list)
	}

	const sectionIdByPath = new Map<string, string>()
	const globalUsedIds = new Set<string>()
	const preparedChapters = rawSpineChapters.map(({ item, rawHtml }, index) => {
		const sectionId = `epub-sec-${index + 1}`
		globalUsedIds.add(sectionId)
		sectionIdByPath.set(item.href.toLowerCase(), sectionId)
		return {
			item,
			rawHtml,
			sectionId
		}
	})

	const idMapByPath = new Map<string, Map<string, string>>()
	for (const chapter of preparedChapters) {
		const fileIdMap = new Map<string, string>()
		const bodyContent =
			chapter.rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ??
			chapter.rawHtml

		for (const match of bodyContent.matchAll(
			/(?<![A-Za-z0-9_-])id\s*=\s*(?:"([^"]*)"|'([^']*)')/gi
		)) {
			const originalId = (match[1] ?? match[2] ?? '').trim()
			if (!originalId || fileIdMap.has(originalId)) continue
			let assignedId = originalId
			if (globalUsedIds.has(assignedId)) {
				assignedId = `${chapter.sectionId}__${originalId}`
				let suffix = 1
				while (globalUsedIds.has(assignedId)) {
					assignedId = `${chapter.sectionId}__${originalId}_${suffix++}`
				}
			}
			globalUsedIds.add(assignedId)
			fileIdMap.set(originalId, assignedId)
		}
		idMapByPath.set(chapter.item.href.toLowerCase(), fileIdMap)
	}

	const loadedExternalCssPaths = new Set<string>()
	const sharedCssChunks: string[] = []
	const sectionsHtml: string[] = []

	for (const chapter of preparedChapters) {
		const chapterDir = dirname(chapter.item.href)
		const chapterPathKey = chapter.item.href.toLowerCase()
		const fileIdMap = idMapByPath.get(chapterPathKey)

		// Collect linked stylesheets into shared scoped CSS once per stylesheet path.
		for (const linkMatch of chapter.rawHtml.matchAll(/<link\b([^>]*?)\/?>/gi)) {
			const attrs = parseAttributes(linkMatch[1] ?? '')
			const rel = (attrs.rel || '').toLowerCase()
			if (!rel.includes('stylesheet') || !attrs.href) continue
			const cssPath = resolveHrefWithFragment(chapterDir, attrs.href).path
			const cssKey = cssPath.toLowerCase()
			if (!cssPath || loadedExternalCssPaths.has(cssKey)) continue
			const rawCss = archive.readEntryText(cssPath)
			if (!rawCss) continue
			loadedExternalCssPaths.add(cssKey)
			const withDataUrls = rewriteCssUrls(
				rawCss,
				dirname(cssPath),
				resolveAssetDataUri
			)
			const scoped = scopeCssToContainer(withDataUrls, '#scroll-container')
			if (scoped.trim()) sharedCssChunks.push(scoped)
		}

		// Collect inline <style> blocks and scope them strictly to this chapter section.
		const inlineCssChunks: string[] = []
		let workingHtml = chapter.rawHtml.replace(
			/<style\b[^>]*>([\s\S]*?)<\/style>/gi,
			(_full, cssText: string) => {
				const withDataUrls = rewriteCssUrls(
					cssText,
					chapterDir,
					resolveAssetDataUri
				)
				const scoped = scopeCssToContainer(
					withDataUrls,
					`#${chapter.sectionId}`
				)
				if (scoped.trim()) inlineCssChunks.push(scoped)
				return ''
			}
		)

		const bodyMatch = workingHtml.match(/<body\b([^>]*)>([\s\S]*?)<\/body>/i)
		const bodyClassAttr = bodyMatch
			? parseAttributes(bodyMatch[1] ?? '').class
			: undefined
		let bodyHtml = bodyMatch
			? bodyMatch[2]!
			: workingHtml
					.replace(/<\?xml[\s\S]*?\?>/gi, '')
					.replace(/<!DOCTYPE[\s\S]*?>/gi, '')
					.replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, '')

		bodyHtml = bodyHtml
			.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
			.replace(/<link\b[^>]*\/?>/gi, '')
			.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
			.replace(/<object\b[^>]*>[\s\S]*?<\/object>/gi, '')

		bodyHtml = bodyHtml.replace(
			new RegExp(`<(${NON_VOID_XHTML_TAGS})\\b([^>]*?)\\s*/>`, 'gi'),
			'<$1$2></$1>'
		)

		if (fileIdMap && fileIdMap.size > 0) {
			bodyHtml = bodyHtml.replace(
				/(?<![A-Za-z0-9_-])id\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
				(full, dq: string | undefined, sq: string | undefined) => {
					const orig = (dq ?? sq ?? '').trim()
					const mapped = fileIdMap.get(orig)
					if (!mapped || mapped === orig) return full
					return `id="${escapeHtml(mapped)}"`
				}
			)
		}

		// Replace raster-only <svg><image .../></svg> wrappers (common in Standard Ebooks) with clean <img>.
		bodyHtml = bodyHtml.replace(
			/<svg\b([^>]*)>([\s\S]*?)<\/svg>/gi,
			(fullSvg, svgAttrsChunk: string, svgInner: string) => {
				const hasVectors =
					/<(?:path|circle|rect|polygon|polyline|line|ellipse|text|tspan|use)\b/i.test(
						svgInner
					)
				const imageMatches = [...svgInner.matchAll(/<image\b([^>]*?)\/?>/gi)]
				if (!hasVectors && imageMatches.length === 1) {
					const imgAttrs = parseAttributes(imageMatches[0]![1] ?? '')
					const rawHref = imgAttrs['xlink:href'] ?? imgAttrs.href
					const dataUri = rawHref ? resolveAssetDataUri(rawHref, chapterDir) : null
					if (dataUri) {
						const titleInSvg = svgInner.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)
						const altText = titleInSvg ? stripTags(titleInSvg[1]!) : ''
						return `<img src="${dataUri}"${altText ? ` alt="${escapeHtml(altText)}"` : ''} style="max-width: 100%; height: auto;" />`
					}
				}

				const updatedInner = svgInner.replace(
					/<image\b([^>]*?)(\/?)>/gi,
					(fullImg, attrChunk: string, selfClose: string) => {
						const attrs = parseAttributes(attrChunk)
						const rawHref = attrs['xlink:href'] ?? attrs.href
						const dataUri = rawHref
							? resolveAssetDataUri(rawHref, chapterDir)
							: null
						if (!dataUri) return fullImg
						const stripped = attrChunk
							.replace(
								/(?<![A-Za-z0-9_-])xlink:href\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,
								''
							)
							.replace(
								/(?<![A-Za-z0-9_-])href\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,
								''
							)
						return `<image${stripped} href="${dataUri}" xlink:href="${dataUri}"${selfClose}>`
					}
				)
				const svgAttrs = parseAttributes(svgAttrsChunk)
				const styleAttr = svgAttrs.style
					? svgAttrsChunk
					: `${svgAttrsChunk} style="max-width: 100%; height: auto;"`
				return `<svg${styleAttr}>${updatedInner}</svg>`
			}
		)

		bodyHtml = bodyHtml.replace(
			/<img\b([^>]*?)\/?>/gi,
			(full, attrChunk: string) => {
				const attrs = parseAttributes(attrChunk)
				const dataUri = attrs.src
					? resolveAssetDataUri(attrs.src, chapterDir)
					: null
				if (!dataUri) return full
				const updatedAttrs = attrChunk
					.replace(
						/(?<![A-Za-z0-9_-])srcset\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/gi,
						''
					)
					.replace(
						/(?<![A-Za-z0-9_-])src\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
						`src="${dataUri}"`
					)
				return `<img${updatedAttrs}/>`
			}
		)

		bodyHtml = bodyHtml.replace(
			/style\s*=\s*(?:"([^"]*)"|'([^']*)')/gi,
			(full, dq: string | undefined, sq: string | undefined) => {
				const styleValue = dq ?? sq ?? ''
				if (!styleValue.toLowerCase().includes('url(')) return full
				const rewritten = rewriteCssUrls(
					styleValue,
					chapterDir,
					resolveAssetDataUri
				)
				return `style="${escapeHtml(rewritten)}"`
			}
		)

		bodyHtml = bodyHtml.replace(/<a\b([^>]*?)>/gi, (full, attrChunk: string) => {
			const attrs = parseAttributes(attrChunk)
			const href = attrs.href?.trim()
			if (
				!href ||
				href.startsWith('http://') ||
				href.startsWith('https://') ||
				href.startsWith('mailto:')
			) {
				return full
			}
			const resolved = resolveHrefWithFragment(chapterDir, href)
			const targetKey = resolved.path
				? resolved.path.toLowerCase()
				: chapterPathKey
			const targetSectionId = sectionIdByPath.get(targetKey)
			const targetIdMap = idMapByPath.get(targetKey)
			const mappedFragment = resolved.fragment
				? targetIdMap?.get(resolved.fragment) ?? resolved.fragment
				: undefined
			const nextTarget = mappedFragment || targetSectionId
			if (!nextTarget) return full
			const updated = attrChunk.replace(
				/(?<![A-Za-z0-9_-])href\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
				`href="#${escapeHtml(nextTarget)}"`
			)
			return `<a${updated}>`
		})

		const matchingToc = tocLabelsByPath.get(chapterPathKey)
		const primaryTocLabel = matchingToc?.[0]?.label || ''
		const isFirstSpineTocMatch =
			Boolean(primaryTocLabel) && !matchingToc?.[0]?.fragment

		const inlineStyleTag =
			inlineCssChunks.length > 0
				? `<style>${inlineCssChunks.join('\n').replace(/<\/style/gi, '<\\/style')}</style>`
				: ''
		const classAttr = bodyClassAttr
			? ` class="${escapeHtml(bodyClassAttr)}"`
			: ''
		const titleAttr = primaryTocLabel
			? ` data-title="${escapeHtml(primaryTocLabel)}"`
			: ' data-title=""'
		const spineChapterAttr = isFirstSpineTocMatch
			? ' data-reader-chapter="1"'
			: ''

		sectionsHtml.push(
			`<section id="${chapter.sectionId}" data-epub-spine="1"${spineChapterAttr}${titleAttr}${classAttr}>\n${inlineStyleTag}${bodyHtml.trim()}\n</section>`
		)
	}

	let children: EbookOutputChaptersInner['children'] = []

	if (tocEntries.length > 0) {
		for (const entry of tocEntries) {
			const pathKey = entry.targetPath.toLowerCase()
			const sectionId = sectionIdByPath.get(pathKey)
			if (!sectionId) continue

			const idMap = idMapByPath.get(pathKey)
			const resolvedFragment = entry.fragment
				? idMap?.get(entry.fragment) ??
					(idMap?.has(entry.fragment) ? entry.fragment : undefined)
				: undefined
			const link = resolvedFragment || sectionId

			children.push({
				name:
					entry.depth > 0
						? `${'  '.repeat(Math.min(entry.depth, 3))}${entry.label}`
						: entry.label,
				link
			})
		}
	} else {
		children = preparedChapters
			.map(chapter => {
				const heading = extractHeadingTitle(chapter.rawHtml)
				return heading ? { name: heading, link: chapter.sectionId } : null
			})
			.filter((item): item is { name: string; link: string } => item !== null)
	}

	// Mark exact anchor targets from TOC so progress calculation follows real chapters precisely.
	if (children.length > 0) {
		const tocTitleById = new Map<string, string>()
		for (const child of children) {
			const trimmedTitle = child.name.trim()
			if (trimmedTitle && !tocTitleById.has(child.link)) {
				tocTitleById.set(child.link, trimmedTitle)
			}
		}
		for (let i = 0; i < sectionsHtml.length; i++) {
			sectionsHtml[i] = sectionsHtml[i]!.replace(
				/(<[^>]*\bid\s*=\s*"([^"]+)"[^>]*)(>)/gi,
				(full, beforeClose: string, elemId: string, close: string) => {
					const title = tocTitleById.get(elemId)
					if (!title) return full
					if (beforeClose.includes('data-reader-chapter="1"')) return full
					const needsTitle = !beforeClose.includes('data-title=')
					return `${beforeClose} data-reader-chapter="1"${needsTitle ? ` data-title="${escapeHtml(title)}"` : ''}${close}`
				}
			)
		}
	}

	const sharedCssBlock =
		sharedCssChunks.length > 0
			? `<style data-epub-css="1">\n${sharedCssChunks.join('\n').replace(/<\/style/gi, '<\\/style')}\n</style>`
			: ''

	const file = `
			${sharedCssBlock}
			<div id="scroll-container">
				${sectionsHtml.join('\n')}
			</div>
	`

	return {
		file,
		chapters: [
			{
				title: bookTitle,
				children
			}
		]
	}
}

export function parseEpubBase64ToReaderHtml(
	base64: string,
	options: ParseEpubOptions = {}
): ParsedEpubResult {
	return parseEpubToReaderHtml(base64ToBytes(base64), options)
}
