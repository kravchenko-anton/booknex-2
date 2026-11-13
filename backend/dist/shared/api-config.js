export const getFileUrl = (path) => {
    if (path?.startsWith('http'))
        return path;
    return `https://f005.backblazeb2.com/file/Booknex/${path}`;
};
//# sourceMappingURL=api-config.js.map