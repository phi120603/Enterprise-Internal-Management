import {
  BREAKPOINT_TRIGGERS,
  HEIGHT_BREAKPOINT_TRIGGERS,
} from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useHeightBreakpoint } from "./useHeightBreakpoint";

/** Returns true when the viewport is narrow (width) or short (height, e.g. landscape phone) enough to show card view instead of table. */
export function useListCardView() {
  const isNarrow = useBreakpoint(BREAKPOINT_TRIGGERS.listCardView);
  const isShort = useHeightBreakpoint(HEIGHT_BREAKPOINT_TRIGGERS.listCardView);
  return isNarrow || isShort;
}
