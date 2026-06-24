/**
 * Returns a comparator that sorts by an ISO datetime string field.
 * @param getTime - accessor returning the ISO string from an item
 * @param direction - "asc" (oldest first) | "desc" (newest first). Defaults to "asc".
 */
export function byDateTime<T>(
  getTime: (item: T) => string | null | undefined,
  direction: "asc" | "desc" = "asc",
): (a: T, b: T) => number {
  return (a, b) => {
    const tA = getTime(a) ? new Date(getTime(a)!).getTime() : 0;
    const tB = getTime(b) ? new Date(getTime(b)!).getTime() : 0;
    return direction === "desc" ? tB - tA : tA - tB;
  };
}
