import { type ComponentProps } from "react";
import { Button, BUTTON_RADIUS } from "@/components/composite/button";
import styles from "./AddRowButton.module.css";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type AddRowButtonProps = Omit<ComponentProps<typeof Button>, "children"> & {
  label?: string;
  iconOnly?: boolean;
  type?: "button" | "submit" | "reset";
};

const CK = LOCALE_KEYS.common;

export function AddRowButton({
  label = translateKey(CK.addRowAction),
  iconOnly = false,
  type = "button",
  ...props
}: AddRowButtonProps) {
  return (
    <Button
      type={type}
      radius={BUTTON_RADIUS.full}
      icon={iconOnly}
      title={iconOnly ? label : undefined}
      {...props}
    >
      <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
      {!iconOnly && label}
    </Button>
  );
}
