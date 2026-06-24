export type UncRow = {
  code: string;
  amount: number;
  processedDate: string;
};

export const EMPTY_UNC_ROW: UncRow = {
  code: "",
  amount: 0,
  processedDate: "",
};

export const UNC_ROW_FIELDS: (keyof UncRow)[] = [
  "code",
  "amount",
  "processedDate",
];
