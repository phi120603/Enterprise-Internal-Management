import { type FabricExportDomain } from "./fabric.export";
import {
  type FabricDetailResponseDomain,
  type FabricTableResponseDomain,
} from "./fabric.model";

export const mockFabricTable: FabricTableResponseDomain = {
  fabricCategoryList: [
    {
      id: "1",
      name: "Vải Cotton 4 chiều",
      code: "FAB-CT-001",
      material: "Cotton",
      note: "Ưu tiên dùng cho mẫu mùa hè.",
      fabricCategorySketches: [
        { id: "d1", name: "Sketch 1", unit: "m", quantity: 2.5, note: "" },
      ],
    },
    {
      id: "2",
      name: "Vải Lanh mỏng",
      code: "FAB-LN-002",
      material: "Linen",
      note: "Độ co rút thấp.",
      fabricCategorySketches: [],
    },
  ],
  perms: {
    canViewFabricDetail: false,
    canCreateFabric: false,
  },
};

export const mockFabricDetail: FabricDetailResponseDomain = {
  fabricCategory: {
    id: "1",
    name: "Vải Cotton 4 chiều",
    code: "FAB-CT-001",
    material: "Cotton",
    note: "Ưu tiên dùng cho mẫu mùa hè.",
    fabricCategorySketches: [
      {
        id: "d1",
        name: "Sketch 1",
        unit: "m",
        quantity: 2.5,
        note: "Cắt theo chiều dọc.",
      },
    ],
  },
  perms: {
    canUpdateFabric: false,
    canViewSketchDetail: false,
  },
};

export const mockFabricExport: FabricExportDomain[] = [
  {
    id: "1",
    name: "Vải Cotton 4 chiều",
    code: "FAB-CT-001",
    material: "Cotton",
    note: "Ưu tiên dùng cho mẫu mùa hè.",
  },
  {
    id: "2",
    name: "Vải Lanh mỏng",
    code: "FAB-LN-002",
    material: "Linen",
    note: "Độ co rút thấp.",
  },
];
