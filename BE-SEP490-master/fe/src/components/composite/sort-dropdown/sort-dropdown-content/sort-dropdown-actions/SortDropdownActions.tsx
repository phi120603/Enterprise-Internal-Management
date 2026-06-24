import clsx from "clsx";
import { Button, BUTTON_VARIANTS } from "../../../button/Button";
import { useSortDropdownContext } from "../../SortDropdownContext";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

import styles from "./SortDropdownActions.module.css";

type SortDropdownActionsProps = {
  className?: string;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.messages.system;

export function SortDropdownActions<TSort extends string>({
  className,
}: SortDropdownActionsProps) {
  const { reset, apply, autoApply } = useSortDropdownContext<TSort>();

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
