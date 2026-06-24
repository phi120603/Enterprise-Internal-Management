export function getPagination(page: number, pageSize: number, total: number) {
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const totalPages = Math.ceil(total / pageSize);

  return {
    startIndex,
    endIndex,
    totalPages,
  };
}

export function getPaginationRange(
  page: number,
  pageSize: number,
  totalItems: number,
) {
  if (totalItems === 0) {
    return { start: 0, end: 0 };
  }

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);

  return { start, end };
}

export function getPageNumbers(page: number, totalPages: number, range = 2) {
  const start = Math.max(1, page - range);
  const end = Math.min(totalPages, page + range);

  const pages: number[] = [];
  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
}

export function paginateArray<T>(data: T[], page: number, pageSize: number) {
  const total = data.length;
  const { startIndex, endIndex, totalPages } = getPagination(
    page,
    pageSize,
    total,
  );

  return {
    items: data.slice(startIndex, endIndex),
    total,
    totalPages,
    startIndex,
    endIndex,
  };
}
