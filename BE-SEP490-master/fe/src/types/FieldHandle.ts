export type FieldValidator<T = string> = (value: T) => string | undefined;

export type FieldMap<T, V> = Partial<Record<keyof T, V>>;

export type FieldErrors<T> = FieldMap<T, string>;

export type FieldTouched<T> = FieldMap<T, boolean>;

export type Validator<T> = (value: T) => string | undefined;

export type FieldValidatorMap<T> = {
  [K in keyof T]?: Validator<T[K]>;
};
