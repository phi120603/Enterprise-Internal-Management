import { useState, useEffect } from "react";
import { storage } from "@/utils";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    const stored = storage.get<T>(key);
    return stored ?? initialValue;
  });

  useEffect(() => {
    storage.set(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}
