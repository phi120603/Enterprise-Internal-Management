import { useRejectOutboundNoteMutation } from "../mutation/outbound-note";

type UseRejectOutboundNoteParams = {
  id: string;
};

export function useRejectOutboundNote({ id }: UseRejectOutboundNoteParams) {
  const mutation = useRejectOutboundNoteMutation();

  const rejectOutboundNote = async (comment: string) => {
    return mutation.mutateAsync({ id, data: { comment } });
  };

  return {
    rejectOutboundNote,
    loading: mutation.isPending,
    success: mutation.isSuccess,
    error: mutation.error,
    reset: mutation.reset,
  };
}
