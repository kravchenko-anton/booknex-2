const defaultStorageUrl = 'https://f005.backblazeb2.com/file/Booknex';
export const getFileUrl = (path) => {
    if (path?.startsWith('http'))
        return path;
    const base = (process.env.STORAGE_URL ?? defaultStorageUrl).replace(/\/$/, '');
    return `${base}/${path}`;
};
//# sourceMappingURL=api-config.js.map