export type ControlledProps<T> = {
  value: T;
  onChange: (value: T) => void;
};
