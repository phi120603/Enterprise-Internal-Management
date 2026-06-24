export type CollectionRow = {
  planId: string;
  name: string;
  code: string;
};

export const EMPTY_COLLECTION_ROW: CollectionRow = {
  planId: "",
  name: "",
  code: "",
};

export const COLLECTION_ROW_FIELDS: (keyof CollectionRow)[] = [
  "planId",
  "name",
  "code",
];
