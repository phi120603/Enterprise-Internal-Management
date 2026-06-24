export type FabricCategorySketchUi = {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  note: string;
};

type FabricBaseUi = {
  id: string;
  name: string;
  code: string;
  material: string;
  note: string;
  fabricCategorySketches: FabricCategorySketchUi[];
};

export type FabricTableUi = FabricBaseUi;

export type FabricDetailUi = FabricBaseUi;

export type FabricTablePermsUi = {
  canViewFabricDetail: boolean;
  canCreateFabric: boolean;
};

export type FabricDetailPermsUi = {
  canUpdateFabric: boolean;
  canViewSketchDetail: boolean;
};

export type FabricTableResponseUi = {
  fabricCategoryList: FabricTableUi[];
  perms: FabricTablePermsUi;
};

export type FabricDetailResponseUi = {
  fabricCategory: FabricDetailUi;
  perms: FabricDetailPermsUi;
};
