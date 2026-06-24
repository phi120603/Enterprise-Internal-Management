export type FilterProps<T> = {
  value?: T;
  onChange?: (value: T | undefined) => void;
};
