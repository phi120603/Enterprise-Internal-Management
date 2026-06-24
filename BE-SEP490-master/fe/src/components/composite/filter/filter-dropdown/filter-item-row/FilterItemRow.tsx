import { useRef } from "react";
import clsx from "clsx";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { FilterItemRowContext } from "../../FilterItemRowContext";
import { type ComponentHandle } from "@/types";

import styles from "./FilterItemRow.module.css";

export const FILTER_ITEM_ROW_LAYOUTS = {
  default: "default",
  stacked: "stacked",
} as const;

export type FilterItemRowLayout =
  (typeof FILTER_ITEM_ROW_LAYOUTS)[keyof typeof FILTER_ITEM_ROW_LAYOUTS];

type FilterItemRowProps = {
  label: string;
  children: React.ReactNode;
  className?: string;
  layout?: FilterItemRowLayout;
};

export function FilterItemRow({
  label,
  children,
  className,
  layout = FILTER_ITEM_ROW_LAYOUTS.default,
}: FilterItemRowProps) {
  const handleRef = useRef<ComponentHandle | null>(null);
  const isStacked = layout === FILTER_ITEM_ROW_LAYOUTS.stacked;

  function handleClick() {
    handleRef.current?.click?.() ?? handleRef.current?.focus?.();
  }

  return (
    <FilterItemRowContext.Provider
      value={{
        register: (handle: ComponentHandle | null) => {
          handleRef.current = handle;
        },
      }}
    >
      <div
        className={clsx(styles.row, isStacked && styles.rowStacked, className)}
        onClick={handleClick}
      >
        <Text
          textSize={TEXT_SIZES.sm}
          weight={TEXT_WEIGHTS.medium}
          className={clsx(styles.label, isStacked && styles.labelStacked)}
        >
          {label}
        </Text>

        <div
          className={clsx(styles.control, isStacked && styles.controlStacked)}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </FilterItemRowContext.Provider>
  );
}

type FilterItemRowStackedProps = Omit<FilterItemRowProps, "layout">;

export function FilterItemRowStacked(props: FilterItemRowStackedProps) {
  return <FilterItemRow {...props} layout={FILTER_ITEM_ROW_LAYOUTS.stacked} />;
}
