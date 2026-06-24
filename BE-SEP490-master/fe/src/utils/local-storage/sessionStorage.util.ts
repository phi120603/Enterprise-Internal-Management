const safeSessionStorage =
  typeof window !== "undefined" ? window.sessionStorage : null;

const warn = (message: string, error?: unknown) => {
  if (import.meta.env.DEV) {
    console.warn(`[sessionStorage] ${message}`, error);
  }
};

export const sessionStorage = {
  get<T>(key: string): T | null {
    if (!safeSessionStorage) return null;
    try {
      const value = safeSessionStorage.getItem(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch (error) {
      warn(`Failed to read key "${key}"`, error);
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    if (!safeSessionStorage) return;
    try {
      safeSessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      warn(`Failed to write key "${key}"`, error);
    }
  },

  remove(key: string): void {
    if (!safeSessionStorage) return;
    try {
      safeSessionStorage.removeItem(key);
    } catch (error) {
      warn(`Failed to remove key "${key}"`, error);
    }
  },
};
