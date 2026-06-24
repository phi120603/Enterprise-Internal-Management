import styles from "./AddBulkDataButton.module.css";
import { Link, LINK_BUTTON_RADIUS } from "../../../ui/navigation";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import { APP_CONFIG } from "@/data/config/app.config";

type AddDataButtonProps = {
  to: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
  disabled?: boolean;
};

export function AddBulkDataButton({
  to,
  label = translateKey(LOCALE_KEYS.common.bulkCreateAction),
  className,
  iconOnly = false,
  disabled = false,
}: AddDataButtonProps) {
  if (APP_CONFIG.prototype.hideBulkCreate) return null;

  return (
    <Link
      to={to}
      buttonRadius={LINK_BUTTON_RADIUS.full}
      asButton
      icon={iconOnly}
      className={className}
      title={iconOnly ? label : undefined}
      disabled={disabled}
    >
      <Icon name={ICON_KEYS.listAdd} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Link>
  );
}
