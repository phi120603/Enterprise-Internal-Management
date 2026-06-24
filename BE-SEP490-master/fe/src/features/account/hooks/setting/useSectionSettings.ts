import { useState } from "react";
import { refreshPage } from "@/utils";

/**
 * Generic hook for a settings section with multiple fields.
 * Manages draft state independently from any React context.
 * Calling `save` persists values and reloads the page.
 */
export function useSectionSettings<T extends Record<string, unknown>>(
  initial: T,
  onSave: (values: T) => void,
) {
  const [saved] = useState<T>(initial);
  const [draft, setDraft] = useState<T>(initial);

  const isDirty = (Object.keys(saved) as Array<keyof T>).some(
    (key) => draft[key] !== saved[key],
  );

  function updateField<K extends keyof T>(key: K, value: T[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function save() {
    onSave(draft);
    refreshPage();
  }

  return { draft, updateField, isDirty, save };
}
