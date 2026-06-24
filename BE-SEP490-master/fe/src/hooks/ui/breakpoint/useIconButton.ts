import {
  BREAKPOINT_TRIGGERS,
  HEIGHT_BREAKPOINT_TRIGGERS,
} from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useHeightBreakpoint } from "./useHeightBreakpoint";

/** Returns true when the viewport is narrow (width) or short (height, e.g. landscape phone) enough to render icon-only buttons. */
export function useIconButton() {
  const isNarrow = useBreakpoint(BREAKPOINT_TRIGGERS.iconButton); // below xs
  const isShort = useHeightBreakpoint(HEIGHT_BREAKPOINT_TRIGGERS.iconButton);
  return isNarrow || isShort;
}
