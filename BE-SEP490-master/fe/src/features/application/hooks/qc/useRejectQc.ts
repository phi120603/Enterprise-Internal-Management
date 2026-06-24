import { useRejectQcMutation } from "../mutation/qc";

type UseRejectQcParams = {
  id: string;
};

export function useRejectQc({ id }: UseRejectQcParams) {
  const mutation = useRejectQcMutation();

  const rejectQc = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectQc,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
