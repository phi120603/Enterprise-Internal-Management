import { useMutation, useQueryClient } from "@tanstack/react-query";
import { accountingService } from "../../../services";
import { type InvoiceFormData } from "../../../entities/invoice";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateInvoiceMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, InvoiceFormData>({
    mutationFn: (data: InvoiceFormData) =>
      accountingService.createInvoice(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.accounting.invoices,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.accounting.invoiceExport,
        }),
      ]);
    },
  });
}
