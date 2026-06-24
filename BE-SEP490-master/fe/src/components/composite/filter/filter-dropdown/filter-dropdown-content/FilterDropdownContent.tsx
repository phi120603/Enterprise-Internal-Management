import clsx from "clsx";
import { Dropdown, type DropdownContentProps } from "../../../dropdown";

import styles from "./FilterDropdownContent.module.css";
import {
  Divider,
  DIVIDER_ORIENTATION,
  DIVIDER_SIZE,
  DIVIDER_THICKNESS,
} from "../../../../ui/divider";
import { FilterDropdownActions } from "../filter-dropdown-actions";

type FilterDropdownContentProps = DropdownContentProps;

export function FilterDropdownContent({
  children,
  className,
  ...props
}: FilterDropdownContentProps) {
  return (
    <Dropdown.Content {...props} className={clsx(styles.content, className)}>
      <div className={styles.itemsViewport} data-dropdown-scroll-viewport>
        <div className={styles.itemsGrid}>{children}</div>
      </div>
      <Divider
        orientation={DIVIDER_ORIENTATION.horizontal}
        size={DIVIDER_SIZE.full}
        thickness={DIVIDER_THICKNESS.lg}
      />
      <FilterDropdownActions />
    </Dropdown.Content>
  );
}
