import { type Sort } from "@/types";
import { QUERY_PARAM_KEYS } from "@/data/config/query/query-params.config";
import {
  hasSearchParam,
  isValidSortDirection,
  parseJsonObject,
} from "./shared";

type SortSearchParamOptions = {
  sortFieldParamName?: string;
  sortDirectionParamName?: string;
  legacySortsParamName?: string;
};

export function getTableSortsFromSearchParams<TSort extends string>(
  searchParams: URLSearchParams,
  {
    sortFieldParamName = QUERY_PARAM_KEYS.sortField,
    sortDirectionParamName = QUERY_PARAM_KEYS.sortDirection,
    legacySortsParamName = QUERY_PARAM_KEYS.sorts,
  }: SortSearchParamOptions = {},
): Sort<TSort>[] | undefined {
  const sortFields = searchParams.getAll(sortFieldParamName);
  const sortDirections = searchParams.getAll(sortDirectionParamName);

  if (sortFields.length > 0) {
    const sorts = sortFields
      .map((field, i) => ({
        field: field as TSort,
        direction: sortDirections[i] ?? null,
      }))
      .filter((sort): sort is Sort<TSort> =>
        isValidSortDirection(sort.direction),
      );

    if (sorts.length > 0) return sorts;
  }

  const legacySorts = parseJsonObject<Sort<TSort>[]>(
    searchParams.get(legacySortsParamName),
  );

  if (!Array.isArray(legacySorts) || legacySorts.length === 0) {
    return undefined;
  }

  return legacySorts.filter(
    (sort): sort is Sort<TSort> =>
      typeof sort?.field === "string" &&
      isValidSortDirection(sort?.direction ?? null),
  );
}

export function syncTableSortsSearchParams<TSort extends string>(
  searchParams: URLSearchParams,
  sorts: Sort<TSort>[] | undefined,
  {
    sortFieldParamName = QUERY_PARAM_KEYS.sortField,
    sortDirectionParamName = QUERY_PARAM_KEYS.sortDirection,
    legacySortsParamName = QUERY_PARAM_KEYS.sorts,
  }: SortSearchParamOptions = {},
): boolean {
  let didChange = false;

  if (hasSearchParam(searchParams, legacySortsParamName)) {
    searchParams.delete(legacySortsParamName);
    didChange = true;
  }

  const prevFields = searchParams.getAll(sortFieldParamName);
  const prevDirections = searchParams.getAll(sortDirectionParamName);
  const nextFields = sorts?.map((s) => String(s.field)) ?? [];
  const nextDirections = sorts?.map((s) => s.direction) ?? [];

  const unchanged =
    prevFields.length === nextFields.length &&
    prevFields.every((f, i) => f === nextFields[i]) &&
    prevDirections.every((d, i) => d === nextDirections[i]);

  if (!unchanged) {
    searchParams.delete(sortFieldParamName);
    searchParams.delete(sortDirectionParamName);
    for (let i = 0; i < nextFields.length; i++) {
      searchParams.append(sortFieldParamName, nextFields[i]);
      searchParams.append(sortDirectionParamName, nextDirections[i]);
    }
    didChange = true;
  }

  return didChange;
}
