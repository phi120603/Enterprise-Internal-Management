import {
  type ExcelConfig,
  type ExcelSchema,
  type ExcelCellError,
  type ExcelErrorMessages,
  type ExcelParseResult,
  EXCEL_COLUMN_TYPE,
} from "./excel.type";
import { parseExcelRows } from "./excel-parser";
import {
  createWorkbook,
  createWorkbookFromJson,
  downloadWorkbook,
  getSchemaColumns,
  getSchemaEntries,
  validateExcelHeaders,
} from "./excel.util";
import { readFileAsArrayBuffer } from "../file.utils";
import { getVNFileTimestamp } from "@/utils/date.util";
import { readExcelBuffer } from "./excel-reader";
import { LOCALE_KEYS, translateKey } from "@/lib/i18n";

const CK = LOCALE_KEYS.common;

type ExcelImportWithSchemaResult<T> = ExcelParseResult<T>;

type ExcelImportAndValidateResult<T> = ExcelParseResult<T> & {
  rawRows: Record<string, any>[];
  validRows: T[];
  invalidRows: T[];
  businessValidationErrors: ExcelCellError[];
  invalidRowsForExport: Record<string, string>[];
};

export class ExcelService {
  /**
   * Lightweight import API when you only have a schema.
   * Returns parsed data and validation errors.
   */
  static async importWithSchema<T>(
    file: File,
    schema: ExcelSchema<T>,
    errorMessages?: Partial<ExcelErrorMessages>,
  ): Promise<ExcelImportWithSchemaResult<T>> {
    const messages = resolveErrorMessages(errorMessages);
    const buffer = await readFileAsArrayBuffer(file);

    const { headers, rows } = await readExcelBuffer(buffer, file.name);

    const headerErrors = validateExcelHeaders(headers, schema);

    if (headerErrors.length) {
      return {
        data: [],
        errors: headerErrors.map((message) => ({
          row: 1,
          column: messages.headerColumnLabel,
          message,
        })),
      };
    }

    return parseExcelRows(rows, schema);
  }

  /**
   * Full import API for UI flows that use `ExcelConfig`.
   * Same parsing behavior as `importWithSchema`, but also returns `rawRows`
   * so callers can export invalid rows or show original row content.
   *
   * When `validateRow` is provided, business-rule validation is also applied
   * and the result includes split `validRows`/`invalidRows` metadata.
   */
  static async importAndValidate<T>(
    file: File,
    config: ExcelConfig<T>,
    validateRow?: (row: T) => Partial<Record<keyof T, string>>,
    errorMessages?: Partial<ExcelErrorMessages>,
  ): Promise<ExcelImportAndValidateResult<T>> {
    const messages = resolveErrorMessages(config.errorMessages, errorMessages);
    const buffer = await readFileAsArrayBuffer(file);

    const { headers, rows } = await readExcelBuffer(buffer, file.name);

    const headerErrors = validateExcelHeaders(headers, config.schema);

    if (headerErrors.length) {
      return {
        data: [],
        errors: headerErrors.map((message) => ({
          row: 1,
          column: messages.headerColumnLabel,
          message,
        })),
        rawRows: rows,
        validRows: [] as T[],
        invalidRows: [] as T[],
        businessValidationErrors: [] as ExcelCellError[],
        invalidRowsForExport: [] as Record<string, string>[],
      };
    }

    const parsed = parseExcelRows(rows, config.schema);

    let validRows: T[] = parsed.data;
    const invalidRows = collectParserInvalidRows(
      rows,
      parsed.errors,
      config.schema,
    );
    const businessValidationErrors: ExcelCellError[] = [];
    const parserInvalidIndexes = new Set(
      parsed.errors
        .map((error) => error.row - 2)
        .filter((index) => index >= 0 && index < rows.length),
    );

    if (validateRow) {
      validRows = [];
      let parsedRowIndex = 0;

      rows.forEach((_, rawRowIndex) => {
        if (parserInvalidIndexes.has(rawRowIndex)) {
          return;
        }

        const row = parsed.data[parsedRowIndex];
        parsedRowIndex += 1;

        if (!row) {
          return;
        }

        const rowErrors = validateRow(row);

        if (Object.keys(rowErrors).length === 0) {
          validRows.push(row);
          return;
        }

        invalidRows.push(row);

        const excelRow = rawRowIndex + 2;
        Object.entries(rowErrors).forEach(([field, message]) => {
          if (!message) return;

          const schemaCol = config.schema[field as keyof T] as
            | { header: string }
            | undefined;

          businessValidationErrors.push({
            row: excelRow,
            column: schemaCol?.header ?? field,
            message: message as string,
          });
        });
      });
    }

    const invalidRowsForExport = invalidRows.map((row) => {
      const exportRow: Record<string, string> = {};

      for (const [key, col] of Object.entries(config.schema) as [
        keyof T,
        { header: string } | undefined,
      ][]) {
        if (!col) continue;

        exportRow[col.header] = String(
          (row as Record<keyof T, unknown>)[key] ?? "",
        );
      }

      return exportRow;
    });

    return {
      ...parsed,
      rawRows: rows,
      validRows,
      invalidRows,
      businessValidationErrors,
      invalidRowsForExport,
    };
  }

  static async exportData<T>(data: T[], config: ExcelConfig<T>): Promise<void> {
    const entries = getSchemaEntries(config.schema);
    const columns = getSchemaColumns(config.schema);

    const rows = data.map((item) => {
      const row: Record<string, unknown> = {};

      for (const [key, column] of entries) {
        const value = item[key];
        row[column.header] = column.map ? column.map(value, row) : value;
      }

      return row;
    });

    const workbook = await createWorkbookFromJson(rows, "Data");

    const sheet = workbook.getWorksheet("Data");
    if (!sheet) {
      throw new Error("Worksheet 'Data' not found");
    }

    columns.forEach((column, i) => {
      const col = sheet.getColumn(i + 1);

      col.width = column.width ?? 20;
      col.alignment = { vertical: "top", wrapText: true };
    });

    await downloadWorkbook(workbook, appendTimestamp(config.filename));
  }

  static async exportTemplate<T>(config: ExcelConfig<T>): Promise<void> {
    const fileName = config.templateFilename;
    if (!fileName) {
      throw new Error("Template filename is required for exporting template");
    }

    const columns = getSchemaColumns(config.schema);
    const entries = getSchemaEntries(config.schema);

    const { workbook, worksheet } = await createWorkbook("Template");

    // Header row
    worksheet.addRow(entries.map(([, column]) => column.header));

    // Example rows
    for (const row of config.exampleRows ?? []) {
      worksheet.addRow(entries.map(([key]) => row[key] ?? ""));
    }

    // Column widths
    columns.forEach((column, i) => {
      const col = worksheet.getColumn(i + 1);

      col.width = column.width ?? 20;
      col.alignment = { vertical: "top", wrapText: true };
    });

    // Data validation
    columns.forEach((column, index) => {
      const col = worksheet.getColumn(index + 1);
      const colLetter = col.letter;

      const range = `${colLetter}2:${colLetter}500`;

      if (column.type === EXCEL_COLUMN_TYPE.number) {
        addValidation(worksheet, range, {
          type: "whole",
          allowBlank: true,
          formulae: [],
        });
      }

      if (column.type === EXCEL_COLUMN_TYPE.date) {
        const col = worksheet.getColumn(index + 1);

        col.numFmt = "yyyy-mm-dd";

        addValidation(worksheet, range, {
          type: "date",
          operator: "between",
          allowBlank: true,
          formulae: ["DATE(1900,1,1)", "DATE(2100,12,31)"],
          showErrorMessage: true,
          errorStyle: "stop",
          errorTitle: "Ngày không hợp lệ",
          error: "Vui lòng nhập ngày hợp lệ theo định dạng YYYY-MM-DD",
        });
      }

      if (column.options?.length) {
        addValidation(worksheet, range, {
          type: "list",
          allowBlank: true,
          formulae: [`"${column.options.join(",")}"`],
          showErrorMessage: true,
          errorStyle: "stop",
          errorTitle: "Lựa chọn không hợp lệ",
          error: "Vui lòng chọn một giá trị từ danh sách thả xuống.",
        });
      }
    });

    await downloadWorkbook(workbook, appendTimestamp(fileName));
  }

  static async exportErrors(
    rows: Record<string, any>[],
    errors: ExcelCellError[],
    filename: string,
    errorMessages?: Partial<ExcelErrorMessages>,
  ): Promise<void> {
    const messages = resolveErrorMessages(errorMessages);
    const headerErrors = errors
      .filter((error) => error.row === 1)
      .map((error) => error.message)
      .filter(Boolean);

    const rowErrors = errors.filter((error) => error.row !== 1);
    const errorMap = new Map<number, string[]>();

    for (const e of rowErrors) {
      const key = e.row;
      const msg = `${e.column}: ${e.message}`;

      if (!errorMap.has(key)) {
        errorMap.set(key, []);
      }

      errorMap.get(key)!.push(msg);
    }

    const rowsWithErrors = rows.map((row, index) => {
      const excelRow = index + 2;
      const rowErrors = errorMap.get(excelRow);

      return {
        ...row,
        [messages.errorColumnLabel]: rowErrors ? rowErrors.join("; ") : "",
        [messages.headerErrorColumnLabel]: headerErrors[index] ?? "",
      };
    });

    while (rowsWithErrors.length < headerErrors.length) {
      rowsWithErrors.push({
        [messages.errorColumnLabel]: "",
        [messages.headerErrorColumnLabel]: headerErrors[rowsWithErrors.length],
      });
    }

    const workbook = await createWorkbookFromJson(
      rowsWithErrors,
      messages.importErrorSheetName,
    );

    await downloadWorkbook(workbook, filename);
  }
}

function collectParserInvalidRows<T>(
  rawRows: Record<string, any>[],
  errors: ExcelCellError[],
  schema: ExcelSchema<T>,
): T[] {
  const invalidIndexes = new Set<number>();

  errors.forEach((error) => {
    const idx = error.row - 2;
    if (idx >= 0 && idx < rawRows.length) {
      invalidIndexes.add(idx);
    }
  });

  return Array.from(invalidIndexes).map((idx) =>
    mapRawRowToSchemaRow(rawRows[idx], schema),
  );
}

function mapRawRowToSchemaRow<T>(
  rawRow: Record<string, any>,
  schema: ExcelSchema<T>,
): T {
  const mapped: Partial<Record<keyof T, unknown>> = {};

  for (const [key, column] of getSchemaEntries(schema)) {
    const headers = [column.header, ...(column.aliases ?? [])];

    for (const header of headers) {
      if (rawRow[header] !== undefined) {
        mapped[key] = rawRow[header];
        break;
      }
    }
  }

  return mapped as T;
}

function resolveErrorMessages(
  ...sources: Array<Partial<ExcelErrorMessages> | undefined>
): ExcelErrorMessages {
  return Object.assign({}, getDefaultErrorMessages(), ...sources);
}

function getDefaultErrorMessages(): ExcelErrorMessages {
  return {
    headerColumnLabel: translateKey(CK.excelImportErrors.headerColumnLabel),
    errorColumnLabel: translateKey(CK.excelImportErrors.errorColumnLabel),
    headerErrorColumnLabel: translateKey(
      CK.excelImportErrors.headerErrorColumnLabel,
    ),
    importErrorSheetName: translateKey(
      CK.excelImportErrors.importErrorSheetName,
    ),
  };
}

function addValidation(worksheet: unknown, range: string, rule: unknown): void {
  (
    worksheet as {
      dataValidations?: {
        add: (range: string, rule: unknown) => void;
      };
    }
  ).dataValidations?.add(range, rule);
}

export function appendTimestamp(filename: string): string {
  return `${filename} (${getVNFileTimestamp()})`;
}
