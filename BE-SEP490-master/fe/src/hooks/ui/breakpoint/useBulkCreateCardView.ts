import {
  BREAKPOINT_TRIGGERS,
  HEIGHT_BREAKPOINT_TRIGGERS,
} from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useHeightBreakpoint } from "./useHeightBreakpoint";

/** Returns true when the viewport is narrow (width) or short (height) enough to render card list instead of table on bulk-create pages. */
export function useBulkCreateCardView() {
  const isNarrow = useBreakpoint(BREAKPOINT_TRIGGERS.bulkCreateCardView);
  const isShort = useHeightBreakpoint(
    HEIGHT_BREAKPOINT_TRIGGERS.bulkCreateCardView,
  );
  return isNarrow || isShort;
}
