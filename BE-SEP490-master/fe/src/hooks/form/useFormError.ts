import { useState } from "react";

export function useFormError() {
  const [formError, setFormError] = useState<string | null>(null);

  const clear = () => setFormError(null);

  return {
    formError,
    setFormError,
    clear,
  };
}
