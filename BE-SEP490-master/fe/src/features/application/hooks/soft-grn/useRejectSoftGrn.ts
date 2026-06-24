import { useRejectSoftGrnMutation } from "../mutation/soft-grn";

type UseRejectSoftGrnParams = {
  id: string;
};

export function useRejectSoftGrn({ id }: UseRejectSoftGrnParams) {
  const mutation = useRejectSoftGrnMutation();

  const rejectSoftGrn = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectSoftGrn,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
