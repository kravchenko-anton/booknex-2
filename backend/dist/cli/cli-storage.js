import { existsSync } from 'node:fs';
export function resolveCliStoragePath(envStoragePath = process.env.STORAGE_PATH, defaultMountedPath = '/storage', fallbackLocalPath = '.storage') {
    const configured = envStoragePath?.trim();
    if (configured) {
        return configured;
    }
    if (existsSync(defaultMountedPath)) {
        return defaultMountedPath;
    }
    return fallbackLocalPath;
}
//# sourceMappingURL=cli-storage.js.map