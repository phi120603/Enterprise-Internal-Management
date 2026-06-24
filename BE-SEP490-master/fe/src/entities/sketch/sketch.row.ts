export type FabricCategorySketchRow = {
  fabricCategoryId: string;
  quantity: string;
  unit: string;
  qualify: string;
  note: string;
};

export const EMPTY_FABRIC_CATEGORY_SKETCH_ROW: FabricCategorySketchRow = {
  fabricCategoryId: "",
  quantity: "",
  unit: "",
  qualify: "",
  note: "",
};

export type SketchRow = {
  name: string;
  type: string;
  qualify: string;
  draftId: string;
  note: string;
  fabrics: FabricCategorySketchRow[];
};

export const EMPTY_SKETCH_ROW: SketchRow = {
  name: "",
  type: "",
  qualify: "",
  draftId: "",
  note: "",
  fabrics: [],
};

export const SKETCH_ROW_FIELDS = [
  "name",
  "type",
  "qualify",
  "draftId",
  "note",
] as const satisfies ReadonlyArray<keyof Omit<SketchRow, "fabrics">>;
