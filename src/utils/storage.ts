export class StorageHelper {
    static save<T>(key: string, data: T[]): void {
        localStorage.setItem(key, JSON.stringify(data));
    }

    static load<T>(key: string): T[] {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }
}