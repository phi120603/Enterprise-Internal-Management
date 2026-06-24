import { BREAKPOINT_TRIGGERS } from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";

/** Returns true when task detail cards should switch from accordion to modal. */
export function useTaskDetailModal() {
  return useBreakpoint(BREAKPOINT_TRIGGERS.taskDetailModal);
}
