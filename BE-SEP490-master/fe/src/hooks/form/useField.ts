import { useState } from "react";

export function useField(
  initial: string,
  validate?: (value: string) => string | undefined,
) {
  const [value, setValue] = useState(initial);
  const [touched, setTouched] = useState(false);

  const error = touched && validate ? validate(value) : undefined;

  const onChange = (v: string) => {
    setValue(v);
  };

  const onBlur = () => {
    setTouched(true);
  };

  const reset = () => {
    setValue(initial);
    setTouched(false);
  };

  return {
    value,
    touched,
    error,
    setValue,
    setTouched,
    onChange,
    onBlur,
    reset,
  };
}
