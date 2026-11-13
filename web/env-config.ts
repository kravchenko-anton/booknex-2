import zod from 'zod'

const environmentSchema = zod.object({
	SERVER_URL: zod.string().min(5)
})

export const env = environmentSchema.parse({
	SERVER_URL: process.env.SERVER_URL
})
