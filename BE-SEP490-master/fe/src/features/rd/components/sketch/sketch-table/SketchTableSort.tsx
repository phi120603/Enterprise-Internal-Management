import { type Sort } from "@/types";
import { SortDropdown } from "@/components/composite/sort-dropdown";
import { SKETCH_SORT_CONFIG, type SketchSortField } from "@/entities/sketch";

type SketchTableSortProps = {
  sorts: Sort<SketchSortField>[];
  onApply: (next: Sort<SketchSortField>[]) => void;
  autoApply?: boolean;
  iconOnly?: boolean;
  className?: string;
};

export function SketchTableSort({
  sorts,
  onApply,
  autoApply = false,
  iconOnly = false,
  className,
}: SketchTableSortProps) {
  return (
    <SortDropdown<SketchSortField>
      config={SKETCH_SORT_CONFIG}
      sorts={sorts}
      onApply={onApply}
      autoApply={autoApply}
      className={className}
    >
      <SortDropdown.Trigger iconOnly={iconOnly} />
      <SortDropdown.Content align="end" />
    </SortDropdown>
  );
}
