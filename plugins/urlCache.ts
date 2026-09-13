export const urlCache = {
    cache: new Map(),
    maxCacheSize: 100,

    add(id: string, url: string) {
        if (this.cache.size >= this.maxCacheSize) {
            this.cache.delete(this.cache.keys().next().value);
        }
        this.cache.set(id, url);
    },
    get(id: string) {
        return this.cache.get(id);
    },
}