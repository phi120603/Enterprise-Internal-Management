import { useMutation, useQueryClient } from "@tanstack/react-query";
import { rdService } from "../../../services";
import { type SketchFormData } from "@/entities/sketch";
import { type ApiError } from "@/types";
import { QUERY_KEYS } from "@/data/config/query/query.config";

type CreateSketchVariables = {
  data: SketchFormData;
  file?: File | Blob | null;
};

export function useCreateSketchMutation() {
  const queryClient = useQueryClient();

  return useMutation<{ id: string }, ApiError, CreateSketchVariables>({
    mutationFn: ({ data, file }) => rdService.createSketch(data, file),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.sketches }),
        queryClient.invalidateQueries({ queryKey: QUERY_KEYS.rd.sketchExport }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.sketchCreateContext,
        }),
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.rd.sketchUpdateContext,
        }),
      ]);
    },
  });
}
