import { downloadBlob } from "../file.utils";
import {
  type ExcelColumn,
  type ExcelConfig,
  type ExcelSchema,
} from "./excel.type";
import type * as ExcelJS from "exceljs";
import { LOCALE_KEYS, translateKeyWithParams } from "@/lib/i18n";

const CK = LOCALE_KEYS.common;

const EXCEL_MIME =
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

let excelJsPromise: Promise<typeof import("exceljs")> | null = null;

async function getExcelJS() {
  if (!excelJsPromise) {
    excelJsPromise = import("exceljs");
  }

  return excelJsPromise;
}

// Utility function to extract entries from the Excel schema, filtering out undefined columns
export function getSchemaEntries<T>(
  schema: ExcelSchema<T>,
): [keyof T, ExcelColumn<T, keyof T>][] {
  const entries = Object.entries(schema) as [
    keyof T,
    ExcelColumn<T, keyof T> | undefined,
  ][];

  return entries.filter(([, column]) => column !== undefined) as [
    keyof T,
    ExcelColumn<T, keyof T>,
  ][];
}

// Utility function to extract columns from the Excel schema, filtering out undefined columns
export function getSchemaColumns<T>(schema: ExcelSchema<T>) {
  return Object.values(schema).filter(
    (column): column is ExcelColumn<T, keyof T> => column !== undefined,
  );
}

// Helper function to create an Excel schema with type inference
export function createExcelSchema<T>() {
  return <S extends ExcelSchema<T>>(schema: S) => schema;
}

// Function to create an Excel configuration object from a schema and filename
export function createExcelConfig<T>(
  schema: ExcelSchema<T>,
  filename: string,
  templateFilename?: string,
): ExcelConfig<T> {
  return { schema, filename, templateFilename };
}

// Function to validate that all required headers defined in the schema are present in the provided headers
export function validateExcelHeaders<T>(
  headers: string[],
  schema: ExcelSchema<T>,
): string[] {
  const errors: string[] = [];

  for (const [, column] of getSchemaEntries(schema)) {
    if (!column.required) continue;

    const possibleHeaders = [column.header, ...(column.aliases ?? [])];

    const exists = possibleHeaders.some((h) => headers.includes(h));

    if (!exists) {
      errors.push(
        translateKeyWithParams(CK.excelImportErrors.missingRequiredColumn, {
          column: column.header,
        }),
      );
    }
  }

  return errors;
}

// Utility function to read an Excel file and return the workbook object
export async function readWorkbook(buffer: ArrayBuffer) {
  const ExcelJS = await getExcelJS();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer);
  return workbook;
}

// Utility function to convert an array of arrays (AoA) to a worksheet
export function getFirstSheet(workbook: ExcelJS.Workbook) {
  return workbook.worksheets[0];
}

// Function to create a new Excel workbook from JSON data and a specified sheet name
export async function createWorkbook(sheetName = "Sheet") {
  const ExcelJS = await getExcelJS();
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  return { workbook, worksheet };
}

export async function createWorkbookFromJson(
  rows: Record<string, any>[],
  sheetName = "Sheet",
) {
  const { workbook, worksheet } = await createWorkbook(sheetName);

  if (rows.length === 0) {
    return workbook;
  }

  const headers = Object.keys(rows[0]);

  // Header row
  worksheet.addRow(headers);

  // Data rows
  for (const row of rows) {
    const values = headers.map((h) => row[h]);
    worksheet.addRow(values);
  }

  // Style header
  const headerRow = worksheet.getRow(1);
  headerRow.font = { bold: true };

  // Optional: auto width
  headers.forEach((header, i) => {
    const maxLength = Math.max(
      header.length,
      ...rows.map((r) => String(r[header] ?? "").length),
    );

    worksheet.getColumn(i + 1).width = Math.min(maxLength + 2, 50);
  });

  return workbook;
}

// Function to trigger the download of an Excel file from a workbook object and a specified filename
export async function downloadWorkbook(
  workbook: ExcelJS.Workbook,
  filename: string,
) {
  const buffer = await workbook.xlsx.writeBuffer();

  const blob = new Blob([buffer], { type: EXCEL_MIME });

  downloadBlob(blob, `${filename}.xlsx`);
}

export function worksheetToObjects(worksheet: ExcelJS.Worksheet): {
  headers: string[];
  rows: Record<string, any>[];
} {
  const headers: string[] = [];
  const rows: Record<string, any>[] = [];

  // header row
  worksheet.getRow(1).eachCell((cell) => {
    headers.push(String(cell.value ?? ""));
  });

  // data rows
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;

    const obj: Record<string, any> = {};

    row.eachCell((cell, colNumber) => {
      const header = headers[colNumber - 1];
      obj[header] = normalizeCellValue(cell.value);
    });

    rows.push(obj);
  });

  return { headers, rows };
}

function normalizeCellValue(value: any) {
  if (value == null) return null;

  if (typeof value === "object" && "result" in value) {
    return value.result;
  }

  if (typeof value === "object" && "richText" in value) {
    return value.richText.map((t: any) => t.text).join("");
  }

  if (typeof value === "object" && "text" in value && "hyperlink" in value) {
    return value.text;
  }

  if (value instanceof Date) {
    return value.toISOString();
  }

  return value;
}
