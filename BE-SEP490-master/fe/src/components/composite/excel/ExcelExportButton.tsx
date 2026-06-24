import { ExcelService, type ExcelConfig } from "@/lib";
import { Button, BUTTON_RADIUS } from "../button/Button";
import { ICON_KEYS, Icon } from "../../ui/icon";
import styles from "./ExcelButton.module.css";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type ExportButtonProps<T> = {
  getData: () => Promise<T[] | undefined> | T[] | undefined;
  config: ExcelConfig<T>;
  onError?: (error: unknown | null) => void;
  iconOnly?: boolean;
};

const CK = LOCALE_KEYS.common;

export function ExcelExportButton<T>({
  getData,
  config,
  onError,
  iconOnly = false,
}: ExportButtonProps<T>) {
  async function handleExport() {
    try {
      onError?.(null); // clear previous error

      const data = await getData();

      if (!data || data.length === 0) {
        return;
      }

      await ExcelService.exportData(data, config);
    } catch (error) {
      onError?.(error);
    }
  }

  return (
    <Button
      onClick={handleExport}
      radius={BUTTON_RADIUS.full}
      icon={iconOnly}
      title={iconOnly ? translateKey(CK.exportFile) : undefined}
    >
      <Icon name={ICON_KEYS.download} className={styles.buttonIcon} />
      {!iconOnly && translateKey(CK.exportFile)}
    </Button>
  );
}
