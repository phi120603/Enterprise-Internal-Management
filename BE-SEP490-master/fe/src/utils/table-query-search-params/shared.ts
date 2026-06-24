import { SORT_DIRECTION, type SortDirection } from "@/types";
import { type DateRange } from "react-day-picker";

export function isObjectRecord(
  value: unknown,
): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseJsonObject<T>(value: string | null): T | undefined {
  if (!value) {
    return undefined;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return undefined;
  }
}

export function parseSearchParamValue(value: string): unknown {
  const trimmedValue = value.trim();

  if (trimmedValue.startsWith("{") || trimmedValue.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmedValue);
      // Validate that the parsed JSON is actually an object or array, not a primitive
      if (typeof parsed === "object" && parsed !== null) {
        return parsed;
      }
      // If JSON was valid but parsed to a primitive, fall back to raw string
      return value;
    } catch {
      return value;
    }
  }

  return value;
}

export function serializeSearchParamValue(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }

  if (
    typeof value === "number" ||
    typeof value === "boolean" ||
    typeof value === "bigint"
  ) {
    return String(value);
  }

  return JSON.stringify(value);
}

export function hasSearchParam(
  searchParams: URLSearchParams,
  key: string,
): boolean {
  return searchParams.getAll(key).length > 0;
}

export function updateSearchParam(
  searchParams: URLSearchParams,
  key: string,
  value: string | undefined,
): boolean {
  const currentValue = searchParams.get(key);

  if (value === undefined) {
    if (currentValue !== null) {
      searchParams.delete(key);
      return true;
    }

    return false;
  }

  if (currentValue !== value) {
    searchParams.set(key, value);
    return true;
  }

  return false;
}

export function isValidDateRange(value: unknown): value is DateRange {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const obj = value as Record<string, unknown>;
  const from = obj.from;
  const to = obj.to;

  return (
    from instanceof Date &&
    !Number.isNaN(from.getTime()) &&
    to instanceof Date &&
    !Number.isNaN(to.getTime())
  );
}

export function isValidSortDirection(
  value: string | null,
): value is SortDirection {
  return (
    value === SORT_DIRECTION.ascending ||
    value === SORT_DIRECTION.descending
  );
}

export function sortEntries(entries: Array<[string, string]>) {
  return [...entries].sort(([leftKey, leftValue], [rightKey, rightValue]) => {
    const keyCompare = leftKey.localeCompare(rightKey);

    if (keyCompare !== 0) {
      return keyCompare;
    }

    return leftValue.localeCompare(rightValue);
  });
}

export function areEntriesEqual(
  leftEntries: Array<[string, string]>,
  rightEntries: Array<[string, string]>,
): boolean {
  if (leftEntries.length !== rightEntries.length) {
    return false;
  }

  return leftEntries.every(([leftKey, leftValue], index) => {
    const [rightKey, rightValue] = rightEntries[index];
    return leftKey === rightKey && leftValue === rightValue;
  });
}