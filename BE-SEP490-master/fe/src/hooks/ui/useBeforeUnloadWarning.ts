import { useEffect, useRef } from "react";

type UseBeforeUnloadWarningOptions = {
  when: () => boolean;
};

export function useBeforeUnloadWarning({
  when,
}: UseBeforeUnloadWarningOptions) {
  const whenRef = useRef(when);
  whenRef.current = when;

  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (!whenRef.current()) return;

      event.preventDefault();
      event.returnValue = "";
    };

    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, []);
}
