import { z } from 'zod';
export const GptExplainSchema = z.object({
    selectedText: z.string(),
    context: z.string(),
    bookTitle: z.string()
});
//# sourceMappingURL=gpt-explain.schema.js.map