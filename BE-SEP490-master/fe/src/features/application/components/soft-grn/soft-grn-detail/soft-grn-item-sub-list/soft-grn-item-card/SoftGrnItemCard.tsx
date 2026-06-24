import { TableItemCard } from "@/components/composite/table-card-list";
import { ITEM_CATEGORY_UI, type ItemCategoryUi } from "@/entities/item";
import { type SoftGrnItemUi } from "@/features/application/entities/soft-grn";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatVnd } from "@/utils";

type SoftGrnItemCardProps = {
  item: SoftGrnItemUi;
};

const CK = LOCALE_KEYS.common;
const GRN = LOCALE_KEYS.application.softGrn;
const INV = LOCALE_KEYS.inventory;

function isMaterialCategory(itemCategory: ItemCategoryUi): boolean {
  return (
    itemCategory === ITEM_CATEGORY_UI.material ||
    itemCategory === ITEM_CATEGORY_UI.testMaterial
  );
}

export function SoftGrnItemCard({ item }: SoftGrnItemCardProps) {
  const itemCategory = item.itemCategory;
  const isMaterial = isMaterialCategory(itemCategory);
  const itemFieldLabel = isMaterial
    ? translateKey(INV.item.labels.categoryMaterial)
    : translateKey(INV.item.labels.categoryProduct);

  const selectedFabric = item.fabricCategorySketch ?? null;
  const qualifyHtml = isMaterial
    ? selectedFabric?.qualify
    : item.sketch?.qualify;

  return (
    <TableItemCard
      title={`${item.code} - ${item.name}`}
      fields={[
        {
          label: itemFieldLabel,
          value: item.name,
        },
        {
          label: translateKey(INV.item.labels.skuCode),
          value: item.skuCode,
        },
        {
          label: translateKey(GRN.labels.importedQuantity),
          value: String(item.importedQuantity),
        },
        {
          label: translateKey(GRN.labels.unitPrice),
          value: formatVnd(item.unitPrice ?? 0),
        },
        {
          label: translateKey(INV.item.labels.warehouseName),
          value: item.warehouseName,
        },
        {
          label: translateKey(GRN.labels.itemCategory),
          value: item.itemCategory,
        },
        {
          label: translateKey(GRN.labels.sketchQualify),
          value: (
            <RichTextDisplay
              html={qualifyHtml}
              emptyFallback={translateKey(CK.noData)}
            />
          ),
        },
        ...(isMaterial
          ? [
              {
                label: translateKey(GRN.labels.fabricCategorySketch),
                value: selectedFabric?.name ?? translateKey(CK.noData),
              },
            ]
          : []),
      ]}
    />
  );
}
