import {
  BREAKPOINT_TRIGGERS,
  HEIGHT_BREAKPOINT_TRIGGERS,
} from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useHeightBreakpoint } from "./useHeightBreakpoint";

/** Returns true when the viewport is narrow (width) or short (height, e.g. landscape phone) enough to render icon-only buttons on bulk-create pages. */
export function useBulkCreateIconButton() {
  const isNarrow = useBreakpoint(BREAKPOINT_TRIGGERS.bulkCreateIconButton);
  const isShort = useHeightBreakpoint(
    HEIGHT_BREAKPOINT_TRIGGERS.bulkCreateIconButton,
  );
  return isNarrow || isShort;
}
