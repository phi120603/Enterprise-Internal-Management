import {
  type ExcelSchema,
  type ExcelParseResult,
  type ExcelCellError,
} from "./excel.type";
import { getSchemaEntries } from "./excel.util";
import { LOCALE_KEYS, translateKey } from "@/lib/i18n";

const CK = LOCALE_KEYS.common;

// Main function to parse Excel rows based on the provided schema
export function parseExcelRows<T>(
  rows: Record<string, any>[],
  schema: ExcelSchema<T>,
): ExcelParseResult<T> {
  const result: T[] = [];
  const errors: ExcelCellError[] = [];

  // Iterate through each row and parse according to the schema
  rows.forEach((row, rowIndex) => {
    const parsed = {} as T;
    let hasError = false;

    // Process each column defined in the schema
    for (const [key, column] of getSchemaEntries(schema)) {
      const headers = [column.header, ...(column.aliases ?? [])];

      let value;

      // Check for the value in the row using the header and aliases
      for (const header of headers) {
        if (row[header] !== undefined) {
          value = row[header];
          break;
        }
      }

      // Validate and map the value according to the schema
      try {
        if (value == null || value === "") {
          if (column.required) {
            throw new Error(
              translateKey(CK.excelImportErrors.requiredValueMissing),
            );
          }

          parsed[key] = column.defaultValue as T[typeof key];
          continue;
        }

        parsed[key] = column.map ? column.map(value, row) : value;

        // Additional type checks can be added here if needed
      } catch (err) {
        hasError = true;

        errors.push({
          row: rowIndex + 2,
          column: column.header,
          message: (err as Error).message,
        });
      }
    }

    // If there are no errors for this row, add the parsed object to the result
    if (!hasError) {
      result.push(parsed);
    }
  });

  return {
    data: result,
    errors,
  };
}
