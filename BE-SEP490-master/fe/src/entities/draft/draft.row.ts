export type DraftRow = {
  collectionId: string;
  name: string;
  description: string;
};

export const EMPTY_DRAFT_ROW: DraftRow = {
  collectionId: "",
  name: "",
  description: "",
};

export const DRAFT_ROW_FIELDS = [
  "collectionId",
  "name",
  "description",
] as const;
