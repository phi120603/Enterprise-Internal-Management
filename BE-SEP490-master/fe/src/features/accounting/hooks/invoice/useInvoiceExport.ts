import { useQuery } from "@tanstack/react-query";
import { accountingService } from "../../services";
import {
  type InvoiceExportDomain,
  type InvoiceFilters,
  mockInvoiceExport,
} from "../../entities/invoice";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { type TableQuery } from "@/hooks/query/useTableQuery";
import { buildTableQuery } from "@/utils/query.util";
import { type TableQueryOptions } from "@/types";

type UseInvoiceExportParams = {
  query: TableQuery<InvoiceFilters>;
  options?: TableQueryOptions;
};

export function useInvoiceExport({ query, options }: UseInvoiceExportParams) {
  const useMock = APP_CONFIG.features.useMock;

  const effectiveQuery = buildTableQuery(query, options);

  const queryResult = useQuery<InvoiceExportDomain[]>({
    queryKey: [...QUERY_KEYS.accounting.invoiceExport, effectiveQuery],

    queryFn: useMock
      ? async () => mockInvoiceExport
      : async () => accountingService.getInvoicesExport(effectiveQuery),

    enabled: false,
  });

  return {
    exportInvoices: queryResult.refetch,
    loading: queryResult.isFetching,
    error: queryResult.error,
  };
}
