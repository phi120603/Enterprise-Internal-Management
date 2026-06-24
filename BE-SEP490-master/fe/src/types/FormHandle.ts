export const DATA_FORM_MODES = {
  create: "create",
  update: "update",
} as const;

export type DataFormMode =
  (typeof DATA_FORM_MODES)[keyof typeof DATA_FORM_MODES];

export type UseDataFormParams<T> = {
  initialValues?: T;
  onSubmit: (data: T) => void;
  persist?: boolean;
};

export type DataFormProps<T> = DataFormBaseProps<T> & {
  mode: DataFormMode;
};

export type CreateFormProps<T> = DataFormBaseProps<T> & {
  mode: typeof DATA_FORM_MODES.create;
};

export type UpdateFormProps<T> = DataFormBaseProps<T> & {
  mode: typeof DATA_FORM_MODES.update;
};

export type DataFormBaseProps<T> = {
  initialValues?: T;
  onSubmit: (data: T) => void;
  pending?: boolean;
  apiError?: string;
  onClearApiError?: () => void;
};
