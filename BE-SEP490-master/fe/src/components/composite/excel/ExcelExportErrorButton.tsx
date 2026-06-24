import { ExcelService } from "@/lib";
import { type ExcelCellError, type ExcelErrorMessages } from "@/lib/excel";
import { Button, BUTTON_RADIUS } from "../button/Button";
import { ICON_KEYS, Icon } from "../../ui/icon";
import styles from "./ExcelButton.module.css";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

type ExcelExportErrorButtonProps = {
  rows: Record<string, any>[];
  errors: ExcelCellError[];
  filename: string;
  errorMessages?: Partial<ExcelErrorMessages>;
  onError?: (error: unknown | null) => void;
  iconOnly?: boolean;
};

const CK = LOCALE_KEYS.common;

export function ExcelExportErrorButton({
  rows,
  errors,
  filename,
  errorMessages,
  onError,
  iconOnly = false,
}: ExcelExportErrorButtonProps) {
  async function handleExportErrors() {
    try {
      onError?.(null);
      await ExcelService.exportErrors(rows, errors, filename, errorMessages);
    } catch (error) {
      onError?.(error);
    }
  }

  return (
    <Button
      onClick={handleExportErrors}
      radius={BUTTON_RADIUS.full}
      icon={iconOnly}
      title={iconOnly ? translateKey(CK.exportErrorFile) : undefined}
    >
      <Icon name={ICON_KEYS.errorFile} className={styles.buttonIcon} />
      {!iconOnly && translateKey(CK.exportErrorFile)}
    </Button>
  );
}
