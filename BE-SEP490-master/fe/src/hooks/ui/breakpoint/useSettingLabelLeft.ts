import {
  BREAKPOINT_TRIGGERS,
  HEIGHT_BREAKPOINT_TRIGGERS,
} from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useHeightBreakpoint } from "./useHeightBreakpoint";

/** Returns true when the viewport is wide (width) and tall (height) enough to show setting form labels to the left of their fields. */
export function useSettingLabelLeft() {
  const isNarrow = useBreakpoint(BREAKPOINT_TRIGGERS.settingLabelLeft);
  const isShort = useHeightBreakpoint(
    HEIGHT_BREAKPOINT_TRIGGERS.settingLabelLeft,
  );
  return !isNarrow && !isShort;
}
