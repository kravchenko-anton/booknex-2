import type { EbookOutputChaptersInner } from '../../../shared/api-client'
import { getServerBookHtml } from '../../../shared/helpers/getBookHtml'
import { slugify } from '../../../shared/helpers/slugify'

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
		const c2 = ch2 === '=' || !ch2 ? 0 : (BASE64_LOOKUP[cleaned.charCodeAt(i + 2)] ?? 0)
		const c3 = ch3 === '=' || !ch3 ? 0 : (BASE64_LOOKUP[cleaned.charCodeAt(i + 3)] ?? 0)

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

		cursor += 46 + nameLen + extraLen + commentLen
	}

	const findEntry = (targetPath: string): ZipCentralEntry | undefined => {
		const normalized = normalizeZipPath(targetPath)
		const direct =
			byExactName.get(normalized) ?? byLowerName.get(normalized.toLowerCase())
		if (direct) return direct

		try {
			const decoded = normalizeZipPath(decodeURIComponent(normalized))
			return byExactName.get(decoded) ?? byLowerName.get(decoded.toLowerCase())
		} catch {
			return undefined
		}
	}

	const readEntryBytes = (targetPath: string): Uint8Array | null => {
		const entry = findEntry(targetPath)
		if (!entry) return null
		const offset = entry.localHeaderOffset
		if (offset + 30 > bytes.length || readUint32LE(bytes, offset) !== 0x04034b50) {
			return null
		}
		const localNameLen = readUint16LE(bytes, offset + 26)
		const localExtraLen = readUint16LE(bytes, offset + 28)
		const dataStart = offset + 30 + localNameLen + localExtraLen
		const compressed = bytes.subarray(
			dataStart,
			dataStart + entry.compressedSize
		)
		if (entry.compressionMethod === 0) return compressed
		if (entry.compressionMethod === 8) {
			return inflateRaw(compressed, entry.uncompressedSize)
		}
		return null
	}

	return {
		entries,
		readEntryBytes,
		readEntryText: (targetPath: string) => {
			const data = readEntryBytes(targetPath)
			return data ? decodeUtf8(data) : null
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

function resolveRelativePath(baseDir: string, relativePath: string): string {
	const withoutHash = relativePath.split('#')[0]?.split('?')[0] ?? ''
	const decoded = (() => {
		try {
			return decodeURIComponent(withoutHash)
		} catch {
			return withoutHash
		}
	})()
	if (decoded.startsWith('/')) return normalizeZipPath(decoded)
	return normalizeZipPath(baseDir ? `${baseDir}/${decoded}` : decoded)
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

function toRomanNumeral(value: number): string {
	const table: Array<[number, string]> = [
		[1000, 'M'],
		[900, 'CM'],
		[500, 'D'],
		[400, 'CD'],
		[100, 'C'],
		[90, 'XC'],
		[50, 'L'],
		[40, 'XL'],
		[10, 'X'],
		[9, 'IX'],
		[5, 'V'],
		[4, 'IV'],
		[1, 'I']
	]
	let remaining = Math.max(1, Math.floor(value))
	let result = ''
	for (const [num, symbol] of table) {
		while (remaining >= num) {
			result += symbol
			remaining -= num
		}
	}
	return result
}

function guessImageMimeType(path: string, manifestMime?: string): string {
	if (manifestMime && manifestMime.startsWith('image/')) return manifestMime
	const ext = path.split('.').pop()?.toLowerCase()
	if (ext === 'png') return 'image/png'
	if (ext === 'gif') return 'image/gif'
	if (ext === 'webp') return 'image/webp'
	if (ext === 'svg') return 'image/svg+xml'
	return 'image/jpeg'
}

const NON_VOID_XHTML_TAGS =
	'a|b|blockquote|cite|code|dd|div|dl|dt|em|figcaption|figure|h[1-6]|i|li|ol|p|pre|q|section|small|span|strong|sub|sup|title|u|ul'

function sanitizeChapterHtml(
	rawXhtml: string,
	chapterDir: string,
	readEntryBytes: (path: string) => Uint8Array | null,
	mimeByPath: Map<string, string>,
	chapterLinkByPath: Map<string, string>,
	imageCache: Map<string, string>
): string {
	let html = rawXhtml
	const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)
	if (bodyMatch) {
		html = bodyMatch[1]!
	} else {
		html = html
			.replace(/<\?xml[\s\S]*?\?>/gi, '')
			.replace(/<!DOCTYPE[\s\S]*?>/gi, '')
			.replace(/<head\b[^>]*>[\s\S]*?<\/head>/gi, '')
	}

	html = html
		.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
		.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
		.replace(/<link\b[^>]*\/?>/gi, '')
		.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '')
		.replace(/<object\b[^>]*>[\s\S]*?<\/object>/gi, '')

	// Expand XML self-closing non-void tags (e.g. <a id="p1"/>) so HTML5 WebView doesn't keep them open.
	html = html.replace(
		new RegExp(`<(${NON_VOID_XHTML_TAGS})\\b([^>]*?)\\s*/>`, 'gi'),
		'<$1$2></$1>'
	)

	const resolveImageDataUri = (rawSrc: string): string | null => {
		const trimmed = rawSrc.trim()
		if (!trimmed) return null
		if (
			trimmed.startsWith('data:') ||
			trimmed.startsWith('http://') ||
			trimmed.startsWith('https://')
		) {
			return trimmed
		}
		const resolvedPath = resolveRelativePath(chapterDir, trimmed)
		const cached = imageCache.get(resolvedPath)
		if (cached) return cached

		const bytes = readEntryBytes(resolvedPath)
		if (!bytes) return null

		const mimeType = guessImageMimeType(
			resolvedPath,
			mimeByPath.get(resolvedPath.toLowerCase())
		)
		const dataUri = `data:${mimeType};base64,${bytesToBase64(bytes)}`
		imageCache.set(resolvedPath, dataUri)
		return dataUri
	}

	html = html.replace(/<img\b([^>]*?)\/?>/gi, (_full, attrChunk: string) => {
		const attrs = parseAttributes(attrChunk)
		const dataUri = attrs.src ? resolveImageDataUri(attrs.src) : null
		if (!dataUri) return ''
		const updatedAttrs = attrChunk.replace(
			/\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
			`src="${dataUri}"`
		)
		return `<img${updatedAttrs}/>`
	})

	html = html.replace(/<image\b([^>]*?)(\/?)>/gi, (_full, attrChunk: string, selfClose: string) => {
		const attrs = parseAttributes(attrChunk)
		const rawHref = attrs['xlink:href'] ?? attrs.href
		const dataUri = rawHref ? resolveImageDataUri(rawHref) : null
		if (!dataUri) return ''
		const updatedAttrs = attrChunk.replace(
			/\b(?:xlink:)?href\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
			`href="${dataUri}"`
		)
		return `<image${updatedAttrs}${selfClose}>`
	})

	// Rewrite internal chapter links like href="ch2.xhtml#sec" -> href="#chapter_sectionId"
	html = html.replace(/<a\b([^>]*?)>/gi, (full, attrChunk: string) => {
		const attrs = parseAttributes(attrChunk)
		const href = attrs.href?.trim()
		if (
			!href ||
			href.startsWith('#') ||
			href.startsWith('http://') ||
			href.startsWith('https://') ||
			href.startsWith('mailto:')
		) {
			return full
		}
		const [targetFile, fragment] = href.split('#')
		const resolvedTarget = resolveRelativePath(chapterDir, targetFile || '')
		const targetSectionId = chapterLinkByPath.get(resolvedTarget.toLowerCase())
		if (!targetSectionId && !fragment) return full
		const nextHref = `#${fragment || targetSectionId}`
		const updated = attrChunk.replace(
			/\bhref\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+)/i,
			`href="${escapeHtml(nextHref)}"`
		)
		return `<a${updated}>`
	})

	return html.trim()
}

function extractHeadingTitle(html: string): string {
	const match = html.match(/<(?:h1|h2|h3|title)\b[^>]*>([\s\S]*?)<\/(?:h1|h2|h3|title)>/i)
	if (!match) return ''
	return stripTags(match[1]!)
}

function parseNcxToc(
	ncxXml: string,
	ncxDir: string,
	tocByPath: Map<string, string>
) {
	const navPoints = ncxXml.matchAll(
		/<(?:[\w-]+:)?navPoint\b[^>]*>[\s\S]*?<(?:[\w-]+:)?navLabel\b[^>]*>[\s\S]*?<(?:[\w-]+:)?text\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?text>[\s\S]*?<(?:[\w-]+:)?content\b([^>]*?)\/?>/gi
	)
	for (const match of navPoints) {
		const label = stripTags(match[1]!)
		const attrs = parseAttributes(match[2]!)
		if (!label || !attrs.src) continue
		const path = resolveRelativePath(ncxDir, attrs.src).toLowerCase()
		if (path && !tocByPath.has(path)) {
			tocByPath.set(path, label)
		}
	}
}

function parseNavToc(
	navXhtml: string,
	navDir: string,
	tocByPath: Map<string, string>
) {
	const tocNavMatch =
		navXhtml.match(
			/<nav\b[^>]*\b(?:epub:)?type\s*=\s*["'][^"']*\btoc\b[^"']*["'][^>]*>([\s\S]*?)<\/nav>/i
		) || navXhtml.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i)
	const scope = tocNavMatch ? tocNavMatch[1]! : navXhtml
	for (const match of scope.matchAll(/<a\b([^>]*?)>([\s\S]*?)<\/a>/gi)) {
		const attrs = parseAttributes(match[1]!)
		const label = stripTags(match[2]!)
		if (!label || !attrs.href) continue
		const path = resolveRelativePath(navDir, attrs.href).toLowerCase()
		if (path && !tocByPath.has(path)) {
			tocByPath.set(path, label)
		}
	}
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
			opfPath = normalizeZipPath(parseAttributes(rootfileMatch[1]!)['full-path'] || '')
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
	const titleMatch = opfXml.match(/<(?:[\w-]+:)?title\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?title>/i)
	const bookTitle = (
		options.title ||
		(titleMatch ? stripTags(titleMatch[1]!) : '') ||
		'Untitled book'
	).trim()

	const manifest = new Map<string, ManifestItem>()
	const mimeByPath = new Map<string, string>()

	const manifestBlock =
		opfXml.match(/<(?:[\w-]+:)?manifest\b[^>]*>([\s\S]*?)<\/(?:[\w-]+:)?manifest>/i)?.[1] ||
		opfXml
	for (const match of manifestBlock.matchAll(/<(?:[\w-]+:)?item\b([^>]*?)(?:\/>|>[\s\S]*?<\/(?:[\w-]+:)?item>)/gi)) {
		const attrs = parseAttributes(match[1]!)
		if (!attrs.id || !attrs.href) continue
		const resolvedHref = resolveRelativePath(opfDir, attrs.href)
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

	const spineMatch = opfXml.match(/<(?:[\w-]+:)?spine\b([^>]*)>([\s\S]*?)<\/(?:[\w-]+:)?spine>/i)
	const spineAttrs = spineMatch ? parseAttributes(spineMatch[1]!) : {}
	const spineBody = spineMatch?.[2] || ''

	const spineItems: ManifestItem[] = []
	for (const match of spineBody.matchAll(/<(?:[\w-]+:)?itemref\b([^>]*?)\/?>/gi)) {
		const attrs = parseAttributes(match[1]!)
		if (!attrs.idref) continue
		const item = manifest.get(attrs.idref)
		if (item) spineItems.push(item)
	}

	const tocByPath = new Map<string, string>()
	const navItem = [...manifest.values()].find(item =>
		item.properties.includes('nav')
	)
	if (navItem) {
		const navXhtml = archive.readEntryText(navItem.href)
		if (navXhtml) parseNavToc(navXhtml, dirname(navItem.href), tocByPath)
	}

	const ncxItem =
		(spineAttrs.toc ? manifest.get(spineAttrs.toc) : undefined) ||
		[...manifest.values()].find(
			item =>
				item.mediaType === 'application/x-dtbncx+xml' ||
				item.href.toLowerCase().endsWith('.ncx')
		)
	if (ncxItem) {
		const ncxXml = archive.readEntryText(ncxItem.href)
		if (ncxXml) parseNcxToc(ncxXml, dirname(ncxItem.href), tocByPath)
	}

	const rawSpineChapters = spineItems
		.map(item => ({
			item,
			rawHtml: archive.readEntryText(item.href) || ''
		}))
		.filter(({ rawHtml }) => rawHtml.trim().length > 0)

	const nonCoverChapters = rawSpineChapters.filter(({ item, rawHtml }) => {
		const idOrHref = `${item.id} ${item.href}`.toLowerCase()
		if (!idOrHref.includes('cover')) return true
		const bodyText = stripTags(
			rawHtml.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || rawHtml
		)
		return bodyText.length >= 40
	})

	const activeChapters =
		nonCoverChapters.length > 0 ? nonCoverChapters : rawSpineChapters

	const chapterMeta = activeChapters.map(({ item, rawHtml }, index) => {
		const tocTitle = tocByPath.get(item.href.toLowerCase())
		const headingTitle = extractHeadingTitle(rawHtml)
		const chapterName = (
			tocTitle ||
			headingTitle ||
			`Chapter ${index + 1}`
		).trim()
		const id = String(index + 1)
		const slugPart = slugify(`${chapterName} ${bookTitle}`) || `chapter-${id}`
		const sectionId = `${slugPart}_${id}`
		return {
			item,
			rawHtml,
			id,
			chapterName,
			sectionId
		}
	})

	const chapterLinkByPath = new Map<string, string>()
	for (const meta of chapterMeta) {
		chapterLinkByPath.set(meta.item.href.toLowerCase(), meta.sectionId)
	}

	const imageCache = new Map<string, string>()
	const sectionsHtml: string[] = []
	const children: EbookOutputChaptersInner['children'] = []

	for (const meta of chapterMeta) {
		const cleanHtml = sanitizeChapterHtml(
			meta.rawHtml,
			dirname(meta.item.href),
			archive.readEntryBytes,
			mimeByPath,
			chapterLinkByPath,
			imageCache
		)
		if (!cleanHtml) continue

		const plain = stripTags(cleanHtml)
		const wordCount = plain ? plain.split(/\s+/).filter(Boolean).length : 0
		const readingTime = Math.max(1, Math.ceil(wordCount / 200))

		sectionsHtml.push(
			getServerBookHtml({
				id: meta.id,
				name: escapeHtml(meta.chapterName),
				sectionId: meta.sectionId,
				text: cleanHtml,
				readingTime,
				romanNumber: toRomanNumeral(Number(meta.id))
			})
		)
		children.push({
			name: meta.chapterName,
			link: meta.sectionId
		})
	}

	let coverSrc = options.pictureUrl || ''
	if (!coverSrc) {
		const coverItem =
			[...manifest.values()].find(item =>
				item.properties.includes('cover-image')
			) ||
			[...manifest.values()].find(
				item =>
					item.mediaType.startsWith('image/') &&
					`${item.id} ${item.href}`.toLowerCase().includes('cover')
			)
		if (coverItem) {
			const coverBytes = archive.readEntryBytes(coverItem.href)
			if (coverBytes) {
				coverSrc = `data:${guessImageMimeType(coverItem.href, coverItem.mediaType)};base64,${bytesToBase64(coverBytes)}`
			}
		}
	}

	const coverBlock = coverSrc
		? `<div style="margin-bottom: 40px; user-select: none;">
				<img style='width:100%; height: 300px; object-fit: contain; object-position: center; padding-top: 40px'
					 src="${escapeHtml(coverSrc)}" alt="${escapeHtml(bookTitle)}"
					 onerror="this.style.display='none';"
					  />
			</div>`
		: ''

	const file = `
			${coverBlock}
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
