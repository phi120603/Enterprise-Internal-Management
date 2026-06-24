export type TableProps<T> = {
  data: T[];
};

export type PaginatedTableProps<T> = TableProps<T> & {
  total: number;

  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;

  loading?: boolean;
  usePagination?: boolean;
};
