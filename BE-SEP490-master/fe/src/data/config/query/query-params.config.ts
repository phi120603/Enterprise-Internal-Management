export const QUERY_PARAM_KEYS = {
  phases: "phases",
  perms: "perms",
  page: "page",
  pageSize: "pageSize",
  filter: "filter",
  filters: "filters",
  sortField: "sortField",
  sortDirection: "sortDirection",
  sorts: "sorts",
} as const;

export const QUERY_PARAM_CONFIG = {
  multiValueSeparator: ",",
  keyPathSeparator: ".",
} as const;
