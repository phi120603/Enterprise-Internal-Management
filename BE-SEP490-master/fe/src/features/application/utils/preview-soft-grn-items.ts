import { type SoftItem } from "@/entities/soft-item";

/**
 * Chi tiết Soft GRN từ API có hai nguồn dòng hàng:
 * - Nhập kho (Item + tồn): `importedQuantity` > 0, thường pass/fail = 0.
 * - QC: có `passedQuantity` / `failedQuantity` (0/1 từng dòng).
 *
 * Form preview trước đây chỉ lọc theo pass/fail → với dữ liệu nhập kho thật mảng rỗng, không hiện bảng.
 */
function hasQcStyleCounts(items: SoftItem[]): boolean {
  return items.some((i) => i.passedQuantity > 0 || i.failedQuantity > 0);
}

/** Đơn sản xuất bù: chỉ hiển thị dòng có số lượng không đạt > 0. */
export function filterReplacementOrderPreviewItems(items: SoftItem[]): SoftItem[] {
  return items.filter((i) => i.failedQuantity > 0);
}

/** Đơn nhập kho cứng: ưu tiên dòng QC pass; không có thì hiện dòng đã nhập kho. */
export function filterHardGrnPreviewItems(items: SoftItem[]): SoftItem[] {
  if (items.length === 0) return [];
  if (hasQcStyleCounts(items)) {
    return items.filter((i) => i.passedQuantity > 0);
  }
  return items.filter((i) => i.importedQuantity > 0);
}
