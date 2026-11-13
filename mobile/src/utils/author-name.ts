export function authorName(
	author: string | { name?: string | null } | null | undefined
) {
	if (!author) return ''
	return typeof author === 'string' ? author : author.name ?? ''
}
