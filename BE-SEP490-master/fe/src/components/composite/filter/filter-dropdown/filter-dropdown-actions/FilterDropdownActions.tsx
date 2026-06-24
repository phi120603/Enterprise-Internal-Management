import clsx from "clsx";
import { Button, BUTTON_VARIANTS } from "../../../button";
import { useFilterDropdownContext } from "../FilterDropdownContext";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

import styles from "./FilterDropdownActions.module.css";

type FilterDropdownActionsProps = {
  className?: string;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.messages.system;

export function FilterDropdownActions<TFilters extends Record<string, any>>({
  className,
}: FilterDropdownActionsProps) {
  const { reset, apply, autoApply } = useFilterDropdownContext<TFilters>();

  return (
    <div className={clsx(styles.actions, className)}>
      <Button
        variant={BUTTON_VARIANTS.ghost}
        onClick={reset}
        className={styles.resetButton}
      >
        {translateKey(SYSTEM.deleteAction)}
      </Button>

      {!autoApply && (
        <Button onClick={apply} className={styles.applyButton}>
          {translateKey(CK.apply)}
        </Button>
      )}
    </div>
  );
}
