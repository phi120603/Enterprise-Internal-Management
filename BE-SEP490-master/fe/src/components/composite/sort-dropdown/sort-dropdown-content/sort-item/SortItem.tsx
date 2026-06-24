import clsx from "clsx";
import { Text, TEXT_SIZES, TEXT_WEIGHTS } from "../../../../typography/text";
import { useSortDropdownContext } from "../../SortDropdownContext";
import {
  SORT_OPTION_TYPES,
  SORT_OPTIONS,
  type SortDirection,
  type SortOptionType,
} from "@/types";
import {
  SELECT_VARIANTS,
  SELECT_SIZES,
  SelectField,
  type SelectOption,
} from "../../../select-field/SelectField";
import styles from "./SortItem.module.css";
import { Sortable } from "../../../sortable";

type SortItemProps<TSort extends string> = {
  field: TSort;
  label: string;
  optionType?: SortOptionType;
  stacked?: boolean;
  className?: string;
};

export function SortItem<TSort extends string>({
  field,
  label,
  optionType = SORT_OPTION_TYPES.default,
  stacked = false,
  className,
}: SortItemProps<TSort>) {
  const { sorts, setSort } = useSortDropdownContext<TSort>();

  const current = sorts.find((s) => s.field === field);
  const direction = current?.direction ?? null;
  const options: readonly SelectOption<SortDirection | null>[] =
    SORT_OPTIONS[optionType];

  return (
    <div className={clsx(styles.row, stacked && styles.rowStacked, className)}>
      <Sortable.DragHandle
        className={clsx(styles.handle, stacked && styles.handleStacked)}
      />

      <Text
        textSize={TEXT_SIZES.sm}
        weight={TEXT_WEIGHTS.medium}
        className={clsx(styles.label, stacked && styles.labelStacked)}
      >
        {label}
      </Text>

      <SelectField<SortDirection | null>
        value={options.find((o) => o.value === direction) ?? options[0]}
        options={options}
        onChange={(option) => setSort(field, option?.value ?? null)}
        size={SELECT_SIZES.sm}
        variant={SELECT_VARIANTS.primaryGradient}
        className={clsx(styles.select, stacked && styles.selectStacked)}
      />
    </div>
  );
}
