import { useApproveReplacementOrderMutation } from "../mutation/replacement-order";

type UseApproveReplacementOrderParams = {
  id: string;
};

export function useApproveReplacementOrder({
  id,
}: UseApproveReplacementOrderParams) {
  const mutation = useApproveReplacementOrderMutation();

  const approveReplacementOrder = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveReplacementOrder,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
