import { useApproveRecordMutation } from "./mutation";

type UseApproveRecordParams = {
  id: string;
};

export function useApproveRecord({ id }: UseApproveRecordParams) {
  const mutation = useApproveRecordMutation();

  const approveRecord = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveRecord,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
