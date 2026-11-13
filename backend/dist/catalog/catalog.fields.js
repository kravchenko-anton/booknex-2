import { validator } from '../utils/validation/validator.js';
export const catalogSearchFields = (query) => validator()({
    isPublic: true,
    OR: Array.from([
        {
            title: {
                mode: 'insensitive',
                contains: query
            }
        }
    ])
});
//# sourceMappingURL=catalog.fields.js.map