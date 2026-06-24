import { useMemo, useState } from "react";
import { type TocEntry } from "./TableOfContents";
import { buildGroupedTocEntries, type GroupedTocOptions } from "./toc.utils";

type UseGroupedTocResult = {
  tocOpen: boolean;
  setTocOpen: (open: boolean) => void;
  tocEntries: TocEntry[];
  /** Stable ID getter — pass to the rendered group element as `id={getTocTypeId(index)}`. */
  getTocTypeId: (index: number) => string;
  /** Stable ID getter — pass to the rendered item element as `id={getTocItemId(item.id)}`. */
  getTocItemId: (id: string) => string;
};

/**
 * Combines open-state and entry-building for a grouped table of contents.
 *
 * @example
 * const { tocOpen, setTocOpen, tocEntries, getTocTypeId, getTocItemId } =
 *   useGroupedToc(groupedByType, { getItemId: p => p.id, getItemLabel: p => p.name });
 */
export function useGroupedToc<T>(
  groups: Map<string, T[]>,
  options: GroupedTocOptions<T>,
): UseGroupedTocResult {
  const [tocOpen, setTocOpen] = useState(false);

  const { typeIdPrefix = "toc-type", itemIdPrefix = "toc-item" } = options;

  const tocEntries = useMemo<TocEntry[]>(
    () => buildGroupedTocEntries(groups, options),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [groups],
  );

  const getTocTypeId = (index: number) => `${typeIdPrefix}-${index}`;
  const getTocItemId = (id: string) => `${itemIdPrefix}-${id}`;

  return { tocOpen, setTocOpen, tocEntries, getTocTypeId, getTocItemId };
}
