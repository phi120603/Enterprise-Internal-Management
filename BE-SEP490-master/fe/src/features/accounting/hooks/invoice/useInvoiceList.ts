import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { accountingService } from "../../services";
import {
  mockInvoiceTable,
  type InvoiceFilters,
  type InvoiceTableDomain,
} from "../../entities/invoice";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseInvoiceListParams = {
  query: TableQuery<InvoiceFilters>;
  options?: TableQueryOptions;
};

export function useInvoiceList({ query, options }: UseInvoiceListParams) {
  const useMock = APP_CONFIG.features.useMock;
  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<InvoiceTableDomain[]>({
    queryKey: [...QUERY_KEYS.accounting.invoices, effectiveQuery],

    queryFn: useMock
      ? async () => mockInvoiceTable
      : async () => accountingService.getInvoices(effectiveQuery),

    placeholderData: keepPreviousData,
  });

  return {
    invoices: (queryResult.data as InvoiceTableDomain[]) ?? [],
    loading: queryResult.isPending,
    fetching: queryResult.isFetching,
    error: queryResult.error,
    refetch: queryResult.refetch,
  };
}
