export type WarehouseRow = {
  name: string;
  description: string;
};

export const EMPTY_WAREHOUSE_ROW: WarehouseRow = {
  name: "",
  description: "",
};

export const WAREHOUSE_ROW_FIELDS: (keyof WarehouseRow)[] = [
  "name",
  "description",
];
