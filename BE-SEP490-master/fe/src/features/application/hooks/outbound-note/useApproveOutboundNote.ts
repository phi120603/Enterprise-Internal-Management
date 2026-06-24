import { useApproveOutboundNoteMutation } from "../mutation/outbound-note";

type UseApproveOutboundNoteParams = {
  id: string;
};

export function useApproveOutboundNote({ id }: UseApproveOutboundNoteParams) {
  const mutation = useApproveOutboundNoteMutation();

  const approveOutboundNote = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    approveOutboundNote,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
