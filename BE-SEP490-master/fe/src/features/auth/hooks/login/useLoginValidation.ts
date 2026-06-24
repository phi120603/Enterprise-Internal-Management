import { validateEmail, validatePassword } from "../../utils";

type TouchedState = {
  email: boolean;
  password: boolean;
};

export function useLoginValidation(
  email: string,
  password: string,
  touched: TouchedState,
) {
  const emailError = touched.email ? validateEmail(email) : undefined;
  const passwordError = touched.password
    ? validatePassword(password)
    : undefined;

  return {
    emailError,
    passwordError,
  };
}
