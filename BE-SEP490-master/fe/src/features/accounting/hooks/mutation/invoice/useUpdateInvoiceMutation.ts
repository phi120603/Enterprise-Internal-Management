import { useMutation, useQueryClient } from "@tanstack/react-query";
import { accountingService } from "../../../services";
import { type InvoiceFormData } from "../../../entities/invoice";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateInvoiceVariables = {
  id: string;
  data: InvoiceFormData;
};

export function useUpdateInvoiceMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateInvoiceVariables>({
    mutationFn: ({ id, data }: UpdateInvoiceVariables) =>
      accountingService.updateInvoice(id, data),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.accounting.invoices,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.accounting.invoiceExport,
        }),
        queryClient.invalidateQueries({
          queryKey: [
            ...QUERY_KEYS.accounting.invoiceDetail,
            { id: variables.id },
          ],
        }),
      ]);
    },
  });
}
