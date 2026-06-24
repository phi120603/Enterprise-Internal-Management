import { useQuery } from "@tanstack/react-query";
import { accountingService } from "../../services";
import { APP_CONFIG } from "@/data/config/app.config";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import {
  mockInvoiceDetail,
  type InvoiceDetailDomain,
} from "../../entities/invoice";

type UseInvoiceParams = {
  id: string;
};

export function useInvoiceDetail({ id }: UseInvoiceParams) {
  const useMock = APP_CONFIG.features.useMock;

  const result = useQuery<InvoiceDetailDomain>({
    queryKey: [...QUERY_KEYS.accounting.invoiceDetail, { id }],

    queryFn: useMock
      ? async () => mockInvoiceDetail // Just return the first invoice for mock
      : async () => accountingService.getInvoiceById(id),

    enabled: !!id,
  });

  return {
    invoice: (result.data as InvoiceDetailDomain) ?? null,
    loading: result.isPending,
    fetching: result.isFetching,
    error: result.error,
    refetch: result.refetch,
  };
}
