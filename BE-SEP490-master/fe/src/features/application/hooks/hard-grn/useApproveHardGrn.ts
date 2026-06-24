import { useApproveHardGrnMutation } from "../mutation/hard-grn";

type UseApproveHardGrnParams = {
  id: string;
};

export function useApproveHardGrn({ id }: UseApproveHardGrnParams) {
  const mutation = useApproveHardGrnMutation();

  const approveHardGrn = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveHardGrn,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
