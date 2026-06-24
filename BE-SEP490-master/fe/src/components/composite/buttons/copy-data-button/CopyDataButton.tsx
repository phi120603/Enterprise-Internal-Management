import styles from "./CopyDataButton.module.css";
import { Link, LINK_BUTTON_RADIUS } from "../../../ui/navigation";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type CopyDataButtonProps = {
  to: string;
  label?: string;
  className?: string;
  disabled?: boolean;
  iconOnly?: boolean;
  state?: unknown;
};

const CK = LOCALE_KEYS.common;

export function CopyDataButton({
  to,
  label = translateKey(CK.copyAction),
  className,
  disabled,
  iconOnly = false,
  state,
}: CopyDataButtonProps) {
  return (
    <Link
      to={to}
      buttonRadius={LINK_BUTTON_RADIUS.full}
      asButton
      icon={iconOnly}
      className={className}
      disabled={disabled}
      title={iconOnly ? label : undefined}
      state={state}
    >
      <Icon name={ICON_KEYS.contentCopy} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Link>
  );
}
