import { useRejectHardGrnMutation } from "../mutation/hard-grn";

type UseRejectHardGrnParams = {
  id: string;
};

export function useRejectHardGrn({ id }: UseRejectHardGrnParams) {
  const mutation = useRejectHardGrnMutation();

  const rejectHardGrn = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectHardGrn,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
