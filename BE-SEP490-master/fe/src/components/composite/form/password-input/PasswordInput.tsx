import { forwardRef } from "react";
import { Icon, ICON_KEYS } from "../../../ui/icon";
import { Input, type InputProps } from "../../input";
import { Button, BUTTON_VARIANTS } from "../../button";
import styles from "./PasswordInput.module.css";
import { COLOR_TOKENS } from "@/data/constants/ui/tokens";
import { useToggle } from "@/hooks/core";

export const PasswordInput = forwardRef<
  HTMLInputElement,
  Omit<InputProps, "type">
>((props, ref) => {
  const { value: visible, toggle: setVisible } = useToggle(false);

  return (
    <div className={styles.wrapper}>
      <Input
        {...props}
        ref={ref}
        type={visible ? "text" : "password"}
        className={styles.input}
      />

      <Button
        type="button"
        icon
        variant={BUTTON_VARIANTS.ghost}
        className={styles.toggle}
        onClick={setVisible}
        aria-label={visible ? "Hide password" : "Show password"}
        shadow={false}
      >
        <Icon
          name={visible ? ICON_KEYS.showPassword : ICON_KEYS.hidePassword}
          className={styles.toggleIcon}
          color={COLOR_TOKENS.showHidePasswordIcon}
        />
      </Button>
    </div>
  );
});
