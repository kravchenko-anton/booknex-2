import { cpSync } from 'node:fs'

const from = new URL('../generated/api-client', import.meta.url)
cpSync(from, new URL('../../web/shared/api-client', import.meta.url), {
	recursive: true
})
cpSync(from, new URL('../../mobile/src/shared/api-client', import.meta.url), {
	recursive: true
})
