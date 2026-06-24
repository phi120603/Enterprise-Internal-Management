import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vendorService } from "@/features/system/services/vendor";
import { type VendorFormData } from "@/entities/vendor";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useCreateVendorMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, VendorFormData>({
    mutationFn: (data: VendorFormData) => vendorService.createVendor(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.vendor.vendors }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.vendor.vendorExport,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.vendor.vendorCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.vendor.vendorUpdateContext,
        }),
      ]);
    },
  });
}
