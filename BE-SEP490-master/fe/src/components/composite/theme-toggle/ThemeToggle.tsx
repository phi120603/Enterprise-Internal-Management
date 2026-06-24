import { Icon, ICON_KEYS } from "../../ui/icon";
import { Button, BUTTON_RADIUS, BUTTON_VARIANTS } from "../button";
import { COLOR_TOKENS } from "@/data/constants/ui/tokens";
import clsx from "clsx";
import styles from "./ThemeToggle.module.css";

type ThemeToggleProps = {
  isDark: boolean;
  onToggle: () => void;
  buttonClassName?: string;
  iconClassName?: string;
};

export function ThemeToggle({
  isDark,
  onToggle,
  buttonClassName,
  iconClassName,
}: ThemeToggleProps) {
  return (
    <Button
      icon
      variant={BUTTON_VARIANTS.ghost}
      radius={BUTTON_RADIUS.full}
      onClick={onToggle}
      className={clsx(styles.root, buttonClassName)}
      shadow={false}
      aria-label="Toggle theme"
    >
      <Icon
        name={isDark ? ICON_KEYS.lightTheme : ICON_KEYS.darkTheme}
        color={COLOR_TOKENS.themeIcon}
        className={iconClassName}
      />
    </Button>
  );
}
