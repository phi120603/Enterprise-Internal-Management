import { useRejectReplacementOrderMutation } from "../mutation/replacement-order";

type UseRejectReplacementOrderParams = {
  id: string;
};

export function useRejectReplacementOrder({
  id,
}: UseRejectReplacementOrderParams) {
  const mutation = useRejectReplacementOrderMutation();

  const rejectReplacementOrder = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectReplacementOrder,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
