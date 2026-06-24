import { useApproveQcMutation } from "../mutation/qc";

type UseApproveQcParams = {
  id: string;
};

export function useApproveQc({ id }: UseApproveQcParams) {
  const mutation = useApproveQcMutation();

  const approveQc = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveQc,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
