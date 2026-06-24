import { useRejectRecordMutation } from "./mutation";

type UseRejectRecordParams = {
  id: string;
};

export function useRejectRecord({ id }: UseRejectRecordParams) {
  const mutation = useRejectRecordMutation();

  const rejectRecord = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectRecord,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
