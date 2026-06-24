import { useMutation, useQueryClient } from "@tanstack/react-query";
import { vendorService } from "@/features/system/services/vendor";
import {
  type UpdateVendorResponse,
  type VendorFormData,
} from "@/entities/vendor";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateVendorVariables = {
  id: string;
  data: VendorFormData;
  originalStatus: VendorFormData["status"];
};

export function useUpdateVendorMutation() {
  const queryClient = useQueryClient();

  return useMutation<UpdateVendorResponse, ApiError, UpdateVendorVariables>({
    mutationFn: ({ id, data, originalStatus }: UpdateVendorVariables) =>
      vendorService.updateVendor(id, data, originalStatus),
    onSuccess: async (_, variables) => {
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
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.vendor.vendorDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
