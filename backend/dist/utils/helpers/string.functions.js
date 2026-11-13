export function optimizeFilename(filename) {
    const [name, extension] = filename.split(/\.(?=[^.]+$)/);
    if (!name || !extension)
        return filename;
    const optimizedName = name
        .replaceAll(/[^\s\w-]/g, '')
        .trim()
        .replaceAll(/\s+/g, '-')
        .replaceAll(/-+/g, '-') || 'file';
    return `${optimizedName}.${extension}`;
}
//# sourceMappingURL=string.functions.js.map