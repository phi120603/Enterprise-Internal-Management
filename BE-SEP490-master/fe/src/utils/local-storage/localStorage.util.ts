const safeLocalStorage =
  typeof window !== "undefined" ? window.localStorage : null;

const warn = (message: string, error?: unknown) => {
  if (import.meta.env.DEV) {
    console.warn(`[storage] ${message}`, error);
  }
};

export const storage = {
  get<T>(key: string): T | null {
    if (!safeLocalStorage) return null;

    try {
      const value = safeLocalStorage.getItem(key);
      return value ? (JSON.parse(value) as T) : null;
    } catch (error) {
      warn(`Failed to read key "${key}"`, error);
      return null;
    }
  },

  set<T>(key: string, value: T): void {
    if (!safeLocalStorage) return;

    try {
      safeLocalStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      warn(`Failed to write key "${key}"`, error);
    }
  },

  remove(key: string): void {
    if (!safeLocalStorage) return;

    try {
      safeLocalStorage.removeItem(key);
    } catch (error) {
      warn(`Failed to remove key "${key}"`, error);
    }
  },
};
