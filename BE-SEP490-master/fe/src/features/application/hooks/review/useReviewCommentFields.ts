import { useField } from "@/hooks/form";
import { validateComment } from "../../utils";

export function useReviewCommentFields() {
  const comment = useField("", validateComment);

  const markAllTouched = () => {
    comment.setTouched(true);
  };

  const reset = () => {
    comment.reset();
  };

  return {
    comment,
    markAllTouched,
    reset,
  };
}
