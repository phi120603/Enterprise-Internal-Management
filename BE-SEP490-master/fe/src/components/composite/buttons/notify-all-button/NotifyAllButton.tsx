import styles from "./NotifyAllButton.module.css";
import { Button, BUTTON_VARIANTS, BUTTON_RADIUS } from "../../button";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type NotifyAllButtonProps = {
  disabled?: boolean;
  loading?: boolean;
  iconOnly?: boolean;
  onClick: () => void;
  label?: string;
};

export function NotifyAllButton({
  disabled = false,
  loading = false,
  iconOnly = false,
  onClick,
  label = translateKey(LOCALE_KEYS.common.notifyAll),
}: NotifyAllButtonProps) {
  return (
    <Button
      variant={BUTTON_VARIANTS.primary}
      radius={BUTTON_RADIUS.full}
      disabled={disabled}
      loading={loading}
      onClick={onClick}
      icon={iconOnly}
      title={iconOnly ? label : undefined}
    >
      <Icon name={ICON_KEYS.notification} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Button>
  );
}
