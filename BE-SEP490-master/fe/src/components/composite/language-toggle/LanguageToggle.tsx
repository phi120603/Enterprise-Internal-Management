import { Icon, ICON_KEYS } from "../../ui/icon";
import { Button, BUTTON_RADIUS, BUTTON_VARIANTS } from "../button";
import { LOCALE_VALUES, type Locale } from "@/lib/i18n";
import clsx from "clsx";
import styles from "./LanguageToggle.module.css";

type LanguageToggleProps = {
  locale: Locale;
  onToggle: () => void;
  buttonClassName?: string;
  iconClassName?: string;
};

export function LanguageToggle({
  locale,
  onToggle,
  buttonClassName,
  iconClassName,
}: LanguageToggleProps) {
  const nextLocale =
    locale === LOCALE_VALUES.vi ? LOCALE_VALUES.en : LOCALE_VALUES.vi;

  return (
    <Button
      icon
      variant={BUTTON_VARIANTS.ghost}
      radius={BUTTON_RADIUS.full}
      onClick={onToggle}
      className={clsx(styles.root, buttonClassName)}
      shadow={false}
      aria-label={`Switch language to ${nextLocale.toUpperCase()}`}
    >
      <span className={clsx(styles.flagWrapper, iconClassName)}>
        <Icon
          name={locale === LOCALE_VALUES.vi ? ICON_KEYS.vi : ICON_KEYS.en}
          className={styles.flagIcon}
        />
      </span>
    </Button>
  );
}
