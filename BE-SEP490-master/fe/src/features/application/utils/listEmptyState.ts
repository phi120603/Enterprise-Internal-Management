type ListEmptyMessagesParams = {
  hasActiveFilters: boolean;
  emptyListMessage: string;
  noResultsMessage: string;
  noDataMessage: string;
};

export function hasActiveListFilters<T extends object>(filters: T) {
  return Object.values(filters as Record<string, unknown>).some((value) => {
    if (value == null) return false;
    if (typeof value === "string") return value.trim() !== "";
    if (Array.isArray(value)) return value.length > 0;
    if (typeof value === "object") return Object.keys(value).length > 0;
    return true;
  });
}

export function getListEmptyMessages({
  hasActiveFilters,
  emptyListMessage,
  noResultsMessage,
  noDataMessage,
}: ListEmptyMessagesParams) {
  return {
    pageEmptyMessage: hasActiveFilters ? noResultsMessage : emptyListMessage,
    inlineEmptyMessage: hasActiveFilters ? noResultsMessage : noDataMessage,
  };
}
