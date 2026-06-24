import { BREAKPOINT_TRIGGERS } from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";

/** Returns true when the viewport is narrow enough (below md) to display modals in fullscreen mode. */
export function useModalFullScreen() {
  return useBreakpoint(BREAKPOINT_TRIGGERS.modalFullScreen);
}
