import { useEffect, type RefObject } from "react";

type UseSoftGrnDisplayErrorFocusParams = {
  displayError?: string;
  displayErrorRef: RefObject<HTMLDivElement | null>;
  previousDisplayErrorRef: RefObject<string | undefined>;
};

export function useSoftGrnDisplayErrorFocus({
  displayError,
  displayErrorRef,
  previousDisplayErrorRef,
}: UseSoftGrnDisplayErrorFocusParams) {
  useEffect(() => {
    if (
      displayError &&
      displayError !== previousDisplayErrorRef.current &&
      displayErrorRef.current
    ) {
      displayErrorRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      displayErrorRef.current.focus();
    }

    previousDisplayErrorRef.current = displayError;
  }, [displayError, displayErrorRef, previousDisplayErrorRef]);
}
