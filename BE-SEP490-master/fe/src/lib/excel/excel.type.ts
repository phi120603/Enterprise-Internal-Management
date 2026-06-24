// Types for Excel schema definition, parsing results, and dropdown configurations
export const EXCEL_COLUMN_TYPE = {
  text: "text",
  number: "number",
  date: "date",
} as const;

export type ExcelColumnType =
  (typeof EXCEL_COLUMN_TYPE)[keyof typeof EXCEL_COLUMN_TYPE];

export type ExcelColumn<T, K extends keyof T> = {
  header: string;
  required?: boolean;
  aliases?: string[];
  defaultValue?: T[K];
  options?: readonly string[];
  map?: (value: unknown, row: Record<string, unknown>) => T[K];
  type?: ExcelColumnType;
  width?: number;
};

// Main type for defining the structure of an Excel sheet based on a generic type T
export type ExcelSchema<T> = Partial<{
  [K in keyof T]: ExcelColumn<T, K>;
}>;

// Types for parsing results and errors
export type ExcelCellError = {
  row: number;
  column: string;
  message: string;
};

export type ExcelErrorMessages = {
  headerColumnLabel: string;
  errorColumnLabel: string;
  headerErrorColumnLabel: string;
  importErrorSheetName: string;
};

// Type for the result of parsing Excel rows, including both parsed data and any errors encountered
export type ExcelParseResult<T> = {
  data: T[];
  errors: ExcelCellError[];
};

// Type for dropdown configurations in Excel templates
export type ExcelDropdown = {
  column: string;
  values: string[];
};

// Type for the configuration of an Excel template, including schema, filename, example rows, and dropdowns
export type ExcelConfig<T> = {
  schema: ExcelSchema<T>;
  filename: string;
  templateFilename?: string;
  dropdowns?: ExcelDropdown[];
  exampleRows?: Partial<T>[];
  errorMessages?: Partial<ExcelErrorMessages>;
};
