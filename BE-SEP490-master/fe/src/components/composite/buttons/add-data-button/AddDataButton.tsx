import styles from "./AddDataButton.module.css";
import { Link, LINK_BUTTON_RADIUS } from "../../../ui/navigation";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type AddDataButtonProps = {
  to: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
  onClick?: () => void;
  state?: unknown;
  disabled?: boolean;
};

export function AddDataButton({
  to,
  label = translateKey(LOCALE_KEYS.common.createAction),
  className,
  iconOnly = false,
  onClick,
  state,
  disabled = false,
}: AddDataButtonProps) {
  return (
    <Link
      to={to}
      buttonRadius={LINK_BUTTON_RADIUS.full}
      asButton
      icon={iconOnly}
      className={className}
      title={iconOnly ? label : undefined}
      onClick={onClick}
      state={state}
      disabled={disabled}
    >
      <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Link>
  );
}
