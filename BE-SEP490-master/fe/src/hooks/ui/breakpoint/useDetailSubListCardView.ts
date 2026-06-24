import { BREAKPOINT_TRIGGERS } from "@/data/constants/ui/layout";
import { useBreakpoint } from "./useBreakpoint";
import { useListCardView } from "./useListCardView";

/**
 * Detail sublists use card view on the regular narrow/short viewport rules,
 * and also on widths below the dedicated detail-sublist breakpoint.
 */
export function useDetailSubListCardView() {
  const listCardView = useListCardView();
  const belowDetailSubListBreakpoint = useBreakpoint(
    BREAKPOINT_TRIGGERS.detailSubListCardView,
  );

  return listCardView || belowDetailSubListBreakpoint;
}
