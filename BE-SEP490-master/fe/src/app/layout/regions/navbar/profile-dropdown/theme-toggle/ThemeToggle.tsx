import { Text, TEXT_SIZES } from "@/components/typography/text";
import { Switch } from "@/components/ui/switch";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Dropdown } from "@/components/composite/dropdown";
import { useTheme } from "../../../../../providers";
import { COLOR_TOKENS } from "@/data/constants/ui/tokens";
import profileDropdownStyles from "../ProfileDropdown.module.css";
import { isDarkTheme } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const CK = LOCALE_KEYS.common;

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = isDarkTheme(theme);

  return (
    <Dropdown.Item
      onSelect={toggleTheme}
      closeOnSelect={false}
      className={profileDropdownStyles.action}
    >
      <span className={profileDropdownStyles.actionIcon}>
        <Icon
          name={isDark ? ICON_KEYS.lightTheme : ICON_KEYS.darkTheme}
          color={COLOR_TOKENS.themeIcon}
        />
      </span>

      <Text
        textSize={TEXT_SIZES.md}
        className={profileDropdownStyles.actionLabel}
      >
        {translateKey(CK.darkTheme)}
      </Text>

      <Switch
        className={profileDropdownStyles.actionToggle}
        checked={isDark}
        onCheckedChange={(checked) => {
          if (checked !== isDark) toggleTheme();
        }}
      />
    </Dropdown.Item>
  );
}
