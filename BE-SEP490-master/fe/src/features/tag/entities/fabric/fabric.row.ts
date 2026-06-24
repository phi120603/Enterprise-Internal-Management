export type FabricRow = {
  name: string;
  code: string;
  material: string;
  note: string;
};

export const EMPTY_FABRIC_ROW: FabricRow = {
  name: "",
  code: "",
  material: "",
  note: "",
};

export const FABRIC_ROW_FIELDS: (keyof FabricRow)[] = [
  "name",
  "code",
  "material",
  "note",
];
