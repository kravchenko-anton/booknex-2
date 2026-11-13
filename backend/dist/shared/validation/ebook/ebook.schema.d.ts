import { z } from 'zod';
export declare const EBookBaseSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
}, "strip", z.ZodTypeAny, {
    id: string;
    title: string;
}, {
    id: string;
    title: string;
}>;
export declare const EbookOutputSchema: z.ZodObject<{
    file: z.ZodString;
    chapters: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        children: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            link: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            link: string;
            name: string;
        }, {
            link: string;
            name: string;
        }>, "many">;
    }, "strip", z.ZodTypeAny, {
        title: string;
        children: {
            link: string;
            name: string;
        }[];
    }, {
        title: string;
        children: {
            link: string;
            name: string;
        }[];
    }>, "many">;
} & Pick<{
    id: z.ZodString;
    slug: z.ZodString;
    title: z.ZodString;
    picture: z.ZodString;
    author: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
    }, {
        id: string;
        name: string;
    }>;
    rating: z.ZodNumber;
}, "title" | "picture">, "strip", z.ZodTypeAny, {
    file: string;
    title: string;
    picture: string;
    chapters: {
        title: string;
        children: {
            link: string;
            name: string;
        }[];
    }[];
}, {
    file: string;
    title: string;
    picture: string;
    chapters: {
        title: string;
        children: {
            link: string;
            name: string;
        }[];
    }[];
}>;
export declare const StoredEBookSchema: z.ZodObject<{
    chapters: z.ZodArray<z.ZodObject<{
        romanNumber: z.ZodString;
        readingTime: z.ZodNumber;
    } & {
        id: z.ZodString;
        name: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
        text: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        text: string;
        id: string;
        name: string;
        readingTime: number;
        romanNumber: string;
    }, {
        text: string;
        id: string;
        name: string;
        readingTime: number;
        romanNumber: string;
    }>, "many">;
} & {
    id: z.ZodString;
    title: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
}, "strip", z.ZodTypeAny, {
    id: string;
    title: string;
    chapters: {
        text: string;
        id: string;
        name: string;
        readingTime: number;
        romanNumber: string;
    }[];
}, {
    id: string;
    title: string;
    chapters: {
        text: string;
        id: string;
        name: string;
        readingTime: number;
        romanNumber: string;
    }[];
}>;
export declare const EbookSchema: z.ZodObject<{
    chapters: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
        text: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        text: string;
        id: string;
        name: string;
    }, {
        text: string;
        id: string;
        name: string;
    }>, "many">;
} & {
    id: z.ZodString;
    title: z.ZodEffects<z.ZodEffects<z.ZodString, string, string>, string, string>;
}, "strip", z.ZodTypeAny, {
    id: string;
    title: string;
    chapters: {
        text: string;
        id: string;
        name: string;
    }[];
}, {
    id: string;
    title: string;
    chapters: {
        text: string;
        id: string;
        name: string;
    }[];
}>;
export type EBookPayloadType = z.infer<typeof EbookSchema>;
