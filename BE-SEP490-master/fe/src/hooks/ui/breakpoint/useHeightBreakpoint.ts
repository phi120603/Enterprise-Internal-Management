import { useEffect, useState } from "react";
import { HEIGHT_BREAKPOINTS } from "@/data/constants/ui/layout";

type HeightBreakpoint = keyof typeof HEIGHT_BREAKPOINTS;

export function useHeightBreakpoint(breakpoint: HeightBreakpoint) {
  const maxHeight = HEIGHT_BREAKPOINTS[breakpoint];
  const query = `(max-height: ${maxHeight - 1}px)`;

  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
