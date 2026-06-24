import { type ControlledProps } from "@/types";
import { Input, INPUT_HEIGHTS } from "../input";
import { Icon, ICON_KEYS } from "../../ui/icon";
import styles from "./SearchBar.module.css";

type SearchBarProps = ControlledProps<string> & {
  onSearch?: (value: string) => void;
  placeholder?: string;
};

export function SearchBar({
  value = "",
  onChange,
  onSearch,
  placeholder = "Search...",
}: SearchBarProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      onSearch?.(value);
    }
  }

  return (
    <div className={styles.container}>
      <Icon name={ICON_KEYS.search} className={styles.icon} />

      <Input
        value={value}
        placeholder={placeholder}
        inputHeight={INPUT_HEIGHTS.lg}
        className={styles.input}
        onKeyDown={handleKeyDown}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </div>
  );
}
