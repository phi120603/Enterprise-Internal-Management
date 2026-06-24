import { useField } from "@/hooks/form";
import { validateEmail, validatePassword } from "../../utils";

export function useLoginFields() {
  const email = useField("", validateEmail);
  const password = useField("", validatePassword);

  const markAllTouched = () => {
    email.setTouched(true);
    password.setTouched(true);
  };

  const reset = () => {
    email.reset();
    password.reset();
  };

  return {
    email,
    password,
    markAllTouched,
    reset,
  };
}
