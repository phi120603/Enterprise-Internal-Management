type FabricCategorySketchDto = {
  technicalSketchId: string;
  technicalSketchName: string;
  technicalSketchType: string;
  unit: string;
  quantity: number;
  note: string;
};

type FabricBaseDto = {
  id: string;
  fabricCategoryName: string;
  fabricCategoryCode: string;
  material: string;
  note: string;
  technicalSketchFabrics: FabricCategorySketchDto[];
};

export type FabricTableDto = FabricBaseDto;

export type FabricDetailDto = FabricBaseDto;

export type FabricTablePerms = {
  canViewFabricDetail: boolean;
  canCreateFabric: boolean;
};

export type FabricDetailPerms = {
  canUpdateFabric: boolean;
  canViewTechnicalSketchDetail: boolean;
};

export type FabricTableDtoResponse = {
  fabricCategoryList: FabricTableDto[];
  perms: FabricTablePerms;
};

export type FabricDetailDtoResponse = {
  fabricCategory: FabricDetailDto;
  perms: FabricDetailPerms;
};

export type FabricCreateContextDtoResponse = {};

export type FabricUpdateContextDtoResponse = {
  fabric: FabricDetailDto;
};

export type SketchUpdateContextDtoResponse = {
  fabric: FabricDetailDto;
};

export type FabricCreateDto = {
  fabricCategoryName: string;
  fabricCategoryCode: string;
  material: string;
  note: string;
};

export type FabricUpdateDto = {
  fabricCategoryName: string;
  fabricCategoryCode: string;
  material: string;
  note: string;
};

export type FabricBulkCreateDto = {
  fabricCategoryName: string;
  fabricCategoryCode: string;
  material: string;
  note: string;
};

export type FabricCategorySketchCreateDto = {
  fabricCategoryId: string;
  quantity: number;
  unit: string;
  note: string;
};

export type FabricExportDto = FabricBaseDto & {
  note: string;
};
