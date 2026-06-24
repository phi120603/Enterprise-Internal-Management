import { useField } from "@/hooks/form";
import { mapForgotPasswordError, validateEmail } from "../../utils";
import { useForgotPasswordMutation } from "../mutation";
import { useFormError } from "@/hooks/form";

export function useForgotPasswordForm() {
  const forgotPasswordMutation = useForgotPasswordMutation();
  const { formError, setFormError, clear: clearFormError } = useFormError();

  const email = useField("", validateEmail);

  const handleSubmit = async () => {
    email.setTouched(true);
    clearFormError();

    if (email.error) return;

    try {
      await forgotPasswordMutation.mutateAsync({
        email: email.value,
      });

      return true;
    } catch (err: any) {
      setFormError(mapForgotPasswordError(err));
      return false;
    }
  };

  return {
    email,
    formError,
    loading: forgotPasswordMutation.isPending,
    handleSubmit,
  };
}
