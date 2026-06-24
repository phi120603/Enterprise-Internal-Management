import clsx from "clsx";
import { Button, BUTTON_PADDINGS, BUTTON_RADIUS } from "../../button/Button";
import { Dropdown, type DropdownTriggerProps } from "../../dropdown";
import { useSortDropdownContext } from "../SortDropdownContext";

import styles from "./SortDropdownTrigger.module.css";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type SortDropdownTriggerProps = Omit<
  DropdownTriggerProps,
  "children" | "asChild"
> & {
  iconOnly?: boolean;
};

const CK = LOCALE_KEYS.common;

export function SortDropdownTrigger<TSorts extends string>({
  className,
  iconOnly = false,
  ...props
}: SortDropdownTriggerProps) {
  const { activeCount } = useSortDropdownContext<TSorts>();
  const sortIcon = activeCount > 0 ? ICON_KEYS.sortOn : ICON_KEYS.sortOff;

  return (
    <Dropdown.Trigger {...props} asChild>
      <Button
        className={clsx(styles.trigger, className)}
        radius={BUTTON_RADIUS.full}
        padding={iconOnly ? BUTTON_PADDINGS.none : BUTTON_PADDINGS.lg}
        icon={iconOnly}
        title={iconOnly ? translateKey(CK.sort) : undefined}
      >
        <Icon
          name={sortIcon}
          className={clsx(styles.buttonIcon, iconOnly && styles.buttonIconOnly)}
        />
        {!iconOnly && (
          <>
            {translateKey(CK.sort)}
            {activeCount > 0 && ` (${activeCount})`}
          </>
        )}
      </Button>
    </Dropdown.Trigger>
  );
}
