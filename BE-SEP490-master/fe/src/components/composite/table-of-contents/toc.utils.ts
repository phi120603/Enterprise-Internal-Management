import { type TocEntry } from "./TableOfContents";

export type GroupedTocOptions<T> = {
  /** Prefix for level-1 (group) IDs. Defaults to "toc-type". */
  typeIdPrefix?: string;
  /** Prefix for level-2 (item) IDs. Defaults to "toc-item". */
  itemIdPrefix?: string;
  /** Extract the unique key for a level-2 item. */
  getItemId: (item: T) => string;
  /** Extract the display label for a level-2 item. */
  getItemLabel: (item: T) => string;
};

/**
 * Builds a flat `TocEntry[]` from a grouped `Map<string, T[]>`.
 *
 * Each map key becomes a level-1 heading; each item within a group
 * becomes a level-2 entry beneath it.
 *
 * IDs are stable as long as map key order and item IDs are stable.
 */
export function buildGroupedTocEntries<T>(
  groups: Map<string, T[]>,
  options: GroupedTocOptions<T>,
): TocEntry[] {
  const {
    typeIdPrefix = "toc-type",
    itemIdPrefix = "toc-item",
    getItemId,
    getItemLabel,
  } = options;

  const entries: TocEntry[] = [];
  let typeIndex = 0;

  for (const [type, items] of groups.entries()) {
    entries.push({ id: `${typeIdPrefix}-${typeIndex}`, label: type, level: 1 });
    for (const item of items) {
      entries.push({
        id: `${itemIdPrefix}-${getItemId(item)}`,
        label: getItemLabel(item),
        level: 2,
      });
    }
    typeIndex++;
  }

  return entries;
}
