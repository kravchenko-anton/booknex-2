import { z } from 'zod'

export const UploadEpubOutputSchema = z.object({
	slug: z.string(),
	title: z.string()
})
