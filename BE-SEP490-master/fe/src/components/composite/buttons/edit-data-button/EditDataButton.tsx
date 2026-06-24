import styles from "./EditDataButton.module.css";
import { Link, LINK_BUTTON_RADIUS } from "../../../ui/navigation";
import { Button, BUTTON_VARIANTS, BUTTON_RADIUS } from "../../button";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type EditDataButtonBase = {
  label?: string;
  className?: string;
  disabled?: boolean;
  iconOnly?: boolean;
};

type EditDataButtonLinkProps = EditDataButtonBase & {
  to: string;
  onClick?: never;
  state?: unknown;
};

type EditDataButtonClickProps = EditDataButtonBase & {
  onClick: () => void;
  to?: never;
  state?: never;
};

type EditDataButtonProps = EditDataButtonLinkProps | EditDataButtonClickProps;

const CK = LOCALE_KEYS.common;

export function EditDataButton({
  label = translateKey(CK.updateAction),
  className,
  disabled,
  iconOnly = false,
  ...rest
}: EditDataButtonProps) {
  if ("onClick" in rest && rest.onClick) {
    return (
      <Button
        variant={BUTTON_VARIANTS.primaryGradient}
        radius={BUTTON_RADIUS.full}
        icon={iconOnly}
        className={className}
        disabled={disabled}
        title={iconOnly ? label : undefined}
        onClick={rest.onClick}
      >
        <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
        {!iconOnly && label}
      </Button>
    );
  }

  const { to, state } = rest as EditDataButtonLinkProps;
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
      <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Link>
  );
}
