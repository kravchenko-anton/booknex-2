import { z } from 'zod';
export declare const UpdateRecommendationDtoSchema: z.ZodObject<{
    genreSlugs: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    genreSlugs: string[];
}, {
    genreSlugs: string[];
}>;
declare const UpdateRecommendationDto_base: new () => {
    genreSlugs: string[];
};
export declare class UpdateRecommendationDto extends UpdateRecommendationDto_base {
}
export {};
