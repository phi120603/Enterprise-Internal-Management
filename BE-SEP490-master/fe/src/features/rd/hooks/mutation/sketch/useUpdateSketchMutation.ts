import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type SketchFormData } from "@/entities/sketch";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type UpdateSketchVariables = {
  id: string;
  data: SketchFormData;
  file?: File | Blob | null;
};

export function useUpdateSketchMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, UpdateSketchVariables>({
    mutationFn: ({ id, data, file }: UpdateSketchVariables) =>
      rdService.updateSketch(id, data, file),
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.sketches }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.sketchExport }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.sketchCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.sketchUpdateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: [...QUERY_KEYS.rd.sketchDetail, { id: variables.id }],
        }),
      ]);
    },
  });
}
