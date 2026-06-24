import {
  type readXlsxFile as ReadXlsxFileFn,
  type Row,
  type CellValue,
} from "read-excel-file/browser";

type ReaderMod = { readXlsxFile: typeof ReadXlsxFileFn };

let readerPromise: Promise<ReaderMod> | null = null;

async function getReader(): Promise<typeof ReadXlsxFileFn> {
  if (!readerPromise) {
    readerPromise = import("read-excel-file/browser") as Promise<ReaderMod>;
  }

  const mod = await readerPromise;
  return mod.readXlsxFile;
}

function normalizeCellValue(value: CellValue | null): unknown {
  if (value instanceof Date) {
    return value.toISOString();
  }

  return value;
}

function isCsvFile(fileName?: string): boolean {
  if (!fileName) return false;
  return fileName.toLowerCase().endsWith(".csv");
}

function parseCsvLine(line: string): string[] {
  const values: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];

    if (char === '"') {
      const next = line[i + 1];
      if (inQuotes && next === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === "," && !inQuotes) {
      values.push(current);
      current = "";
      continue;
    }

    current += char;
  }

  values.push(current);
  return values;
}

function parseCsvText(text: string): {
  headers: string[];
  rows: Record<string, unknown>[];
} {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);

  if (lines.length === 0) {
    return { headers: [], rows: [] };
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.trim());

  const rows = lines.slice(1).map((line) => {
    const cells = parseCsvLine(line);
    return Object.fromEntries(
      headers.map((h, i) => [h, (cells[i] ?? "").trim()]),
    );
  });

  return { headers, rows };
}

/**
 * Reads an Excel buffer and returns headers + row objects.
 * Uses read-excel-file (~25 kB) instead of ExcelJS so the heavy
 * ExcelJS chunk is NOT loaded for import-only operations.
 */
export async function readExcelBuffer(
  buffer: ArrayBuffer,
  fileName?: string,
): Promise<{
  headers: string[];
  rows: Record<string, unknown>[];
}> {
  if (isCsvFile(fileName)) {
    const text = new TextDecoder("utf-8").decode(buffer);
    return parseCsvText(text);
  }

  const readXlsxFile = await getReader();

  const allRows: Row[] = await readXlsxFile(buffer);

  if (allRows.length === 0) {
    return { headers: [], rows: [] };
  }

  const [headerRow, ...dataRows] = allRows;

  const headers = (
    headerRow as Array<string | number | boolean | Date | null>
  ).map((v) => (v != null ? String(v) : ""));

  const rows = dataRows.map((row) =>
    Object.fromEntries(
      headers.map((h, i) => [h, normalizeCellValue(row[i] ?? null)]),
    ),
  );

  return { headers, rows };
}
