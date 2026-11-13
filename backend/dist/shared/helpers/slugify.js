export function slugify(input) {
    if (!input)
        return '';
    let slug = input.toLowerCase().trim();
    slug = slug.normalize('NFD').replaceAll(/[\u0300-\u036F]/g, '');
    slug = slug.replaceAll(/[^\d\sa-z-]/g, ' ').trim();
    slug = slug.replaceAll(/[\s-]+/g, '-');
    return slug;
}
//# sourceMappingURL=slugify.js.map