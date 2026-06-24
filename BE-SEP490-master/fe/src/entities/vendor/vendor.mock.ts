import {
  type VendorTableDomain,
  type VendorDetailDomain,
} from "./vendor.model";
import { type VendorExportDomain } from "./vendor.export";
import { VENDOR_STATUS_UI, VENDOR_TYPE_UI } from "./vendor.ui";

export const mockVendorTable: VendorTableDomain[] = [
  {
    id: "vendor-001",
    name: "Nhà sản xuất ABC",
    address: "123 Đường Lê Lợi, Quận 1, TP.HCM",
    description: "Nhà sản xuất vải cao cấp",
    phone: "0901234567",
    status: "active",
    type: "subcontractor",
    createdAt: "2024-01-15T08:00:00.000Z",
  },
  {
    id: "vendor-002",
    name: "Nhà cung cấp XYZ",
    address: "456 Đường Nguyễn Huệ, Quận 1, TP.HCM",
    description: "Nhà cung cấp phụ liệu may mặc",
    phone: "0902345678",
    status: "active",
    type: "supplier",
    createdAt: "2024-01-20T08:00:00.000Z",
  },
  {
    id: "vendor-003",
    name: "Công ty DEF",
    address: "789 Đường Trần Hưng Đạo, Quận 5, TP.HCM",
    description: "Nhà sản xuất phụ kiện thời trang",
    phone: "0903456789",
    status: "inactive",
    type: "subcontractor",
    createdAt: "2024-01-25T08:00:00.000Z",
  },
];

export const mockVendorDetail: VendorDetailDomain = {
  id: "vendor-001",
  name: "Nhà sản xuất ABC",
  address: "123 Đường Lê Lợi, Quận 1, TP.HCM",
  description: "Nhà sản xuất vải cao cấp",
  phone: "0901234567",
  status: "active",
  type: "subcontractor",
  createdAt: "2024-01-15T08:00:00.000Z",
  records: [],
  itemSources: [],
};

export const mockVendorExport: VendorExportDomain[] = [
  {
    id: "vendor-001",
    name: "Nhà sản xuất ABC",
    status: VENDOR_STATUS_UI.active,
    type: VENDOR_TYPE_UI.subcontractor,
    createdAt: "15/01/2024",
  },
  {
    id: "vendor-002",
    name: "Nhà cung cấp XYZ",
    status: VENDOR_STATUS_UI.active,
    type: VENDOR_TYPE_UI.supplier,
    createdAt: "20/01/2024",
  },
];
