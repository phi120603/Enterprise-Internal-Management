export type FilterComponentProps<T> = {
  value: T;
  onChange: (value: T) => void;
  disabled?: boolean;
};
