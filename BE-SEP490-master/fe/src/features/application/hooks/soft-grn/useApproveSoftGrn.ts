import { useApproveSoftGrnMutation } from "../mutation/soft-grn";

type UseApproveSoftGrnParams = {
  id: string;
};

export function useApproveSoftGrn({ id }: UseApproveSoftGrnParams) {
  const mutation = useApproveSoftGrnMutation();

  const approveSoftGrn = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveSoftGrn,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
