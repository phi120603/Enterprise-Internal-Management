import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type SketchBulkCreateDto } from "@/entities/sketch";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

export function useBulkCreateSketchMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, SketchBulkCreateDto>({
    mutationFn: (data: SketchBulkCreateDto) => rdService.bulkCreateSketch(data),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.sketches }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.sketchExport }),
      ]);
    },
  });
}
