import { useEffect, type RefObject } from "react";
import { type ItemCategory } from "@/entities/item";
import { type ReplacementOrderBaseDetailDomain } from "@/features/application/entities/replacement-order";
import { type SoftGrnItemFormData } from "@/features/application/entities/soft-grn";

type UseSoftGrnReplacementOrderSyncParams = {
  formRecordId?: string;
  replacementOrderId?: string;
  replacementOrderDetail: ReplacementOrderBaseDetailDomain | null;
  appliedReplacementOrderRef: RefObject<string | undefined>;
  setRecordId: (
    recordId: string,
    nextItemCategory?: ItemCategory,
    options?: { skipValidation?: boolean },
  ) => void;
  setItems: (items: SoftGrnItemFormData[]) => void;
};

export function useSoftGrnReplacementOrderSync({
  formRecordId,
  replacementOrderId,
  replacementOrderDetail,
  appliedReplacementOrderRef,
  setRecordId,
  setItems,
}: UseSoftGrnReplacementOrderSyncParams) {
  useEffect(() => {
    if (!replacementOrderDetail || !replacementOrderId) {
      appliedReplacementOrderRef.current = undefined;
      return;
    }

    if (appliedReplacementOrderRef.current === replacementOrderId) {
      return;
    }

    const linkedRecordId = replacementOrderDetail.qc.softGrn.record.id;
    if (linkedRecordId && formRecordId !== linkedRecordId) {
      setRecordId(
        linkedRecordId,
        replacementOrderDetail.qc.softGrn.record.itemCategory,
      );
    }

    const mappedItems = (replacementOrderDetail.items ?? [])
      .filter((item) => (item.failedQuantity ?? 0) > 0)
      .map((item) => ({
        itemId: item.itemId ?? null,
        code: item.code,
        name: item.name,
        skuCode: item.skuCode,
        importedQuantity: item.failedQuantity,
        unitPrice: item.unitPrice ?? 0,
        warehouseId: item.warehouseId,
        itemCategory: item.itemCategory,
        fabricCategorySketchId: item.fabricCategorySketch?.id,
        sketchId: item.sketch?.id,
        fabricCategorySketch: item.fabricCategorySketch,
        sketch: item.sketch,
      }));

    setItems(mappedItems);
    appliedReplacementOrderRef.current = replacementOrderId;
  }, [
    appliedReplacementOrderRef,
    formRecordId,
    replacementOrderId,
    replacementOrderDetail,
    setItems,
    setRecordId,
  ]);
}
