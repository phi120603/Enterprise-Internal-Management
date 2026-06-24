import { useRef } from "react";
import { ExcelService, type ExcelConfig } from "@/lib";
import { type ExcelCellError, type ExcelErrorMessages } from "@/lib/excel";
import { Button, BUTTON_RADIUS } from "../button";
import styles from "./ExcelButton.module.css";
import { ICON_KEYS, Icon } from "../../ui/icon";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";

export type ExcelImportMeta<T> = {
  invalidRows: T[];
  businessValidationErrors: ExcelCellError[];
  invalidRowsForExport: Record<string, string>[];
  rawRows: Record<string, any>[];
  errors: ExcelCellError[];
  errorFilename: string;
};

type ExcelImportButtonProps<T> = {
  config: ExcelConfig<T>;
  validateRow?: (row: T) => Partial<Record<keyof T, string>>;
  errorMessages?: Partial<ExcelErrorMessages>;
  onSuccess: (validRows: T[], meta: ExcelImportMeta<T>) => Promise<void> | void;
  onError?: (meta: ExcelImportMeta<T>) => Promise<void> | void;
  disabled?: boolean;
  iconOnly?: boolean;
};

const CK = LOCALE_KEYS.common;

export function ExcelImportButton<T>({
  config,
  validateRow,
  errorMessages,
  onSuccess,
  onError,
  disabled = false,
  iconOnly = false,
}: ExcelImportButtonProps<T>) {
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFile(file: File) {
    const result = await ExcelService.importAndValidate(
      file,
      config,
      validateRow,
      errorMessages,
    );
    const errorFilename = createImportErrorFilename(file.name);
    const createMeta = (errors: ExcelCellError[]): ExcelImportMeta<T> => ({
      invalidRows: result.invalidRows,
      businessValidationErrors: result.businessValidationErrors,
      invalidRowsForExport: result.invalidRowsForExport,
      rawRows: result.rawRows,
      errors,
      errorFilename,
    });

    if (result.data && result.data.length > 0) {
      await onSuccess(result.validRows, createMeta(result.errors));
      return;
    }

    if (result.errors.length > 0) {
      await onError?.(createMeta(result.errors));
      return;
    }

    // Empty file
    await onError?.(createMeta([]));
  }

  function openFilePicker() {
    inputRef.current?.click();
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    handleFile(file);

    // optional: allow selecting the same file again later
    e.target.value = "";
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls,.csv"
        onChange={handleChange}
        style={{ display: "none" }}
      />

      <Button
        onClick={openFilePicker}
        radius={BUTTON_RADIUS.full}
        title={translateKey(CK.importSupportedFormats)}
        icon={iconOnly}
        disabled={disabled}
      >
        <Icon name={ICON_KEYS.upload} className={styles.buttonIcon} />
        {!iconOnly && translateKey(CK.importFile)}
      </Button>
    </>
  );
}

function createImportErrorFilename(fileName: string): string {
  const baseName = fileName.replace(/\.[^/.]+$/, "");
  return `${baseName}-import-errors-${Date.now()}`;
}
