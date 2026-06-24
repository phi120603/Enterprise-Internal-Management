type FabricCategorySketchDomain = {
  id: string;
  name: string;
  unit: string;
  quantity: number;
  note: string;
};

type FabricBase = {
  id: string;
  name: string;
  code: string;
  material: string;
  note: string;
  fabricCategorySketches: FabricCategorySketchDomain[];
};

export type FabricTableDomain = FabricBase;

export type FabricDetailDomain = FabricBase;

export type FabricTablePermsDomain = {
  canViewFabricDetail: boolean;
  canCreateFabric: boolean;
};

export type FabricDetailPermsDomain = {
  canUpdateFabric: boolean;
  canViewSketchDetail: boolean;
};

export type FabricTableResponseDomain = {
  fabricCategoryList: FabricTableDomain[];
  perms: FabricTablePermsDomain;
};

export type FabricDetailResponseDomain = {
  fabricCategory: FabricDetailDomain;
  perms: FabricDetailPermsDomain;
};

export type FabricCreateContextDomain = {};

export type FabricUpdateContextDomain = {
  fabric: FabricDetailDomain;
};
