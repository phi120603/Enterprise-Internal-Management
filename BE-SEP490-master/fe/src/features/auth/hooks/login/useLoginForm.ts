import { useLoginMutation } from "../mutation";
import { useLoginFields } from "./useLoginFields";
import { mapLoginError } from "../../utils";
import { useFormError } from "@/hooks/form";

export function useLoginForm() {
  const loginMutation = useLoginMutation();

  const { email, password, markAllTouched } = useLoginFields();

  const { formError, setFormError, clear: clearFormError } = useFormError();

  const handleSubmit = async (): Promise<boolean> => {
    markAllTouched();
    clearFormError();

    if (email.error || password.error) return false;

    try {
      await loginMutation.mutateAsync({
        email: email.value,
        password: password.value,
      });

      return true;
    } catch (err: any) {
      setFormError(mapLoginError(err));
      return false;
    }
  };

  return {
    email,
    password,
    formError,
    loading: loginMutation.isPending,
    handleSubmit,
  };
}
