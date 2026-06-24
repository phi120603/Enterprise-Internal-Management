import { type Sort, type SortConfig, SORT_OPTION_TYPES } from "@/types";
import { type DateRange } from "react-day-picker";
import { paginateArray } from "./pagination.util";

export type ClientQueryCapabilities = {
  filters: boolean;
  sorts: boolean;
  pagination: boolean;
};

export type ClientQueryParams<T> = {
  /** When false, returns data and total as-is without any processing. */
  enabled: boolean;
  capabilities: ClientQueryCapabilities;
  /** Entity-specific filter predicate. Only called when `capabilities.filters` is true. */
  filterFn?: (item: T) => boolean;
  /**
   * Sort config for the entity. Used to determine the comparator per field:
   * - `text` / `default` — localeCompare string sort
   * - `number` — numeric sort
   * - `time` — ISO date/time sort
   */
  sortConfig?: SortConfig<string>[];
  sorts: Sort[];
  page: number;
  pageSize: number;
};

export type ClientQueryResult<T> = {
  displayData: T[];
  displayTotal: number;
};

/**
 * Returns a filter predicate that performs a case-insensitive substring match.
 * Returns `undefined` when `query` is empty/undefined so `applyClientQuery`
 * skips filtering entirely.
 *
 * @param getValue - Accessor for the string field on the item to search in.
 * @param query    - The search string from the filter state.
 *
 * @example
 * filterFn: makeStringFilterFn((item) => item.name, tableQuery.filters.name)
 */
export function makeStringFilterFn<T>(
  getValue: (item: T) => string | null | undefined,
  query: string | null | undefined,
): ((item: T) => boolean) | undefined {
  if (!query) return undefined;
  const lower = query.toLowerCase();
  return (item) => (getValue(item) ?? "").toLowerCase().includes(lower);
}

type ReviveDateRangeOptions = {
  rejectInvalidBounds?: boolean;
};

function reviveDateBound(value: unknown): Date | undefined {
  if (value instanceof Date) {
    return value;
  }

  if (typeof value === "string") {
    return new Date(value);
  }

  return undefined;
}

export function reviveDateRangeFromUnknown(
  value: unknown,
  options?: ReviveDateRangeOptions,
): DateRange | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return undefined;
  }

  const rawFrom = (value as { from?: unknown }).from;
  const rawTo = (value as { to?: unknown }).to;
  const from = reviveDateBound(rawFrom);
  const to = reviveDateBound(rawTo);

  if (options?.rejectInvalidBounds) {
    if (from && Number.isNaN(from.getTime())) {
      return undefined;
    }

    if (to && Number.isNaN(to.getTime())) {
      return undefined;
    }
  }

  if (!from && !to) {
    return undefined;
  }

  return { from, to };
}

type ParseVnDateOptions = {
  withTime?: boolean;
  allowTrailingText?: boolean;
};

function parseVnDateValue(
  value: string,
  options?: ParseVnDateOptions,
): Date | undefined {
  const input = value.trim();
  const dateOnlyPattern = options?.allowTrailingText
    ? /^(\d{1,2})\/(\d{1,2})\/(\d{4})/
    : /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
  const dateTimePattern =
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/;

  const match = options?.withTime
    ? input.match(dateTimePattern)
    : input.match(dateOnlyPattern);

  if (!match) {
    return undefined;
  }

  const [, day, month, year, hour = "0", minute = "0", second = "0"] = match;

  const parsed = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second),
  );

  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

type DateRangeMatchOptions = ParseVnDateOptions & {
  endOfDayForTo?: boolean;
};

export function matchesDateRangeFromVnString(
  value: string,
  range?: DateRange,
  options?: DateRangeMatchOptions,
): boolean {
  if (!range?.from && !range?.to) {
    return true;
  }

  const parsed = parseVnDateValue(value, options);

  if (!parsed) {
    return false;
  }

  if (range.from && parsed < range.from) {
    return false;
  }

  if (!range.to) {
    return true;
  }

  if (!options?.endOfDayForTo) {
    return parsed <= range.to;
  }

  const endOfDay = new Date(range.to);
  endOfDay.setHours(23, 59, 59, 999);

  return parsed <= endOfDay;
}

export function matchesDateRangeFromDateString(
  value: string,
  range?: DateRange,
  options?: { endOfDayForTo?: boolean },
): boolean {
  if (!range?.from && !range?.to) {
    return true;
  }

  const parsed = new Date(value);

  if (Number.isNaN(parsed.getTime())) {
    return false;
  }

  if (range.from && parsed < range.from) {
    return false;
  }

  if (!range.to) {
    return true;
  }

  if (!options?.endOfDayForTo) {
    return parsed <= range.to;
  }

  const endOfDay = new Date(range.to);
  endOfDay.setHours(23, 59, 59, 999);

  return parsed <= endOfDay;
}

function parseTimeValue(value: unknown): number {
  const raw = String(value ?? "").trim();
  if (!raw) return 0;

  const directTime = new Date(raw).getTime();
  if (!Number.isNaN(directTime)) {
    return directTime;
  }

  const vnDateMatch = raw.match(
    /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/,
  );

  if (!vnDateMatch) {
    return 0;
  }

  const [, day, month, year, hour = "0", minute = "0", second = "0"] =
    vnDateMatch;

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second),
  ).getTime();
}

function compareValues(
  aRaw: unknown,
  bRaw: unknown,
  optionType: SortConfig<string>["optionType"],
): number {
  const type = optionType ?? SORT_OPTION_TYPES.default;

  if (type === SORT_OPTION_TYPES.number) {
    return Number(aRaw ?? 0) - Number(bRaw ?? 0);
  }

  if (type === SORT_OPTION_TYPES.time) {
    return parseTimeValue(aRaw) - parseTimeValue(bRaw);
  }

  // text / default
  return String(aRaw ?? "").localeCompare(String(bRaw ?? ""));
}

/**
 * Applies client-side filter → sort → paginate to a list.
 *
 * - `enabled: false` — returns data unchanged (backend mode, results already processed).
 * - `enabled: true` — applies each step only if its capability flag is true.
 *
 * Sort respects the `optionType` from `sortConfig`:
 * - `text` / `default` — localeCompare
 * - `number` — numeric comparison
 * - `time` — ISO date/time comparison
 */
export function applyClientQuery<T>(
  data: T[],
  {
    enabled,
    capabilities,
    filterFn,
    sortConfig,
    sorts,
    page,
    pageSize,
  }: ClientQueryParams<T>,
): ClientQueryResult<T> {
  if (!enabled) {
    return { displayData: data, displayTotal: data.length };
  }

  let result = data;

  if (capabilities.filters && filterFn) {
    result = result.filter(filterFn);
  }

  if (capabilities.sorts && sorts.length > 0) {
    const sort = sorts[0];
    const fieldConfig = sortConfig?.find((c) => c.field === sort.field);
    result = [...result].sort((a, b) => {
      const aVal = a[sort.field as keyof typeof a];
      const bVal = b[sort.field as keyof typeof b];
      const cmp = compareValues(aVal, bVal, fieldConfig?.optionType);
      return sort.direction === "desc" ? -cmp : cmp;
    });
  }

  if (capabilities.pagination) {
    const { items, total } = paginateArray(result, page, pageSize);

    return { displayData: items, displayTotal: total };
  }

  return { displayData: result, displayTotal: result.length };
}
