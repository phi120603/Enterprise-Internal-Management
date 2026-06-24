import clsx from "clsx";
import { Button, BUTTON_PADDINGS, BUTTON_RADIUS } from "../../../button";
import { Dropdown, type DropdownTriggerProps } from "../../../dropdown";
import { useFilterDropdownContext } from "../FilterDropdownContext";

import styles from "./FilterDropdownTrigger.module.css";
import { Icon, ICON_KEYS } from "../../../../ui/icon";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type FilterDropdownTriggerProps = Omit<
  DropdownTriggerProps,
  "children" | "asChild"
> & {
  iconOnly?: boolean;
};

const CK = LOCALE_KEYS.common;

export function FilterDropdownTrigger<TFilters extends Record<string, any>>({
  className,
  iconOnly = false,
  ...props
}: FilterDropdownTriggerProps) {
  const { activeCount } = useFilterDropdownContext<TFilters>();
  const filterIcon = activeCount > 0 ? ICON_KEYS.filterOn : ICON_KEYS.filterOff;

  return (
    <Dropdown.Trigger {...props} asChild>
      <Button
        className={clsx(styles.trigger, className)}
        radius={BUTTON_RADIUS.full}
        padding={iconOnly ? BUTTON_PADDINGS.none : BUTTON_PADDINGS.lg}
        icon={iconOnly}
        title={iconOnly ? translateKey(CK.filter) : undefined}
      >
        <Icon
          name={filterIcon}
          className={clsx(styles.buttonIcon, iconOnly && styles.buttonIconOnly)}
        />
        {!iconOnly && (
          <>
            {translateKey(CK.filter)}
            {activeCount > 0 && ` (${activeCount})`}
          </>
        )}
      </Button>
    </Dropdown.Trigger>
  );
}
