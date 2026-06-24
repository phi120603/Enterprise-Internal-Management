import { type TableFilters } from "@/types";
import {
  QUERY_PARAM_CONFIG,
  QUERY_PARAM_KEYS,
} from "@/data/config/query/query-params.config";
import {
  areEntriesEqual,
  hasSearchParam,
  isObjectRecord,
  parseJsonObject,
  parseSearchParamValue,
  serializeSearchParamValue,
  sortEntries,
} from "./shared";

type FilterSearchParamOptions = {
  filterParamPrefix?: string;
  legacyFiltersParamName?: string;
};

export function normalizeTableFilters<TFilters extends TableFilters>(
  filters: TFilters,
): TFilters {
  const normalized = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => {
      if (value == null) {
        return false;
      }

      if (typeof value === "string") {
        return value.trim() !== "";
      }

      if (Array.isArray(value)) {
        return value.length > 0;
      }

      if (isObjectRecord(value)) {
        return Object.keys(value).length > 0;
      }

      return true;
    }),
  );

  return normalized as TFilters;
}

export function getTableFiltersFromSearchParams<TFilters extends TableFilters>(
  searchParams: URLSearchParams,
  {
    filterParamPrefix = `${QUERY_PARAM_KEYS.filter}${QUERY_PARAM_CONFIG.keyPathSeparator}`,
    legacyFiltersParamName = QUERY_PARAM_KEYS.filters,
  }: FilterSearchParamOptions = {},
): TFilters | undefined {
  const prefixedKeys = [...new Set(Array.from(searchParams.keys()))].filter(
    (key) => key.startsWith(filterParamPrefix),
  );

  if (prefixedKeys.length === 0) {
    const legacyFilters = parseJsonObject<TFilters>(
      searchParams.get(legacyFiltersParamName),
    );

    if (!legacyFilters || !isObjectRecord(legacyFilters)) {
      return undefined;
    }

    return legacyFilters;
  }

  const filters: Record<string, unknown> = {};

  for (const key of prefixedKeys) {
    const filterKey = key.slice(filterParamPrefix.length);

    if (!filterKey) {
      continue;
    }

    const values = searchParams.getAll(key).map(parseSearchParamValue);

    if (values.length === 0) {
      continue;
    }

    filters[filterKey] = values.length === 1 ? values[0] : values;
  }

  if (Object.keys(filters).length === 0) {
    return undefined;
  }

  return filters as TFilters;
}

export function syncTableFiltersSearchParams<TFilters extends TableFilters>(
  searchParams: URLSearchParams,
  filters: TFilters,
  {
    filterParamPrefix = `${QUERY_PARAM_KEYS.filter}${QUERY_PARAM_CONFIG.keyPathSeparator}`,
    legacyFiltersParamName = QUERY_PARAM_KEYS.filters,
  }: FilterSearchParamOptions = {},
): boolean {
  const nextFilters = normalizeTableFilters(filters);
  const nextEntries = sortEntries(
    Object.keys(nextFilters)
      .sort((leftKey, rightKey) => leftKey.localeCompare(rightKey))
      .flatMap((key) => {
        const value = nextFilters[key];
        const searchParamKey = `${filterParamPrefix}${key}`;

        if (Array.isArray(value)) {
          return value.map(
            (item) =>
              [searchParamKey, serializeSearchParamValue(item)] as [
                string,
                string,
              ],
          );
        }

        return [
          [searchParamKey, serializeSearchParamValue(value)] as [
            string,
            string,
          ],
        ];
      }),
  );

  const currentEntries = sortEntries(
    Array.from(searchParams.entries()).filter(([key]) =>
      key.startsWith(filterParamPrefix),
    ),
  );

  let didChange = false;

  if (hasSearchParam(searchParams, legacyFiltersParamName)) {
    searchParams.delete(legacyFiltersParamName);
    didChange = true;
  }

  if (areEntriesEqual(currentEntries, nextEntries)) {
    return didChange;
  }

  for (const [key] of currentEntries) {
    searchParams.delete(key);
  }

  for (const [key, value] of nextEntries) {
    searchParams.append(key, value);
  }

  return true;
}
