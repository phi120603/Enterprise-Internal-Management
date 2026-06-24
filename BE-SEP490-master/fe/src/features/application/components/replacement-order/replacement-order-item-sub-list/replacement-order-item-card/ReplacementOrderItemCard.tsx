import { type SoftItem, type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import { TableItemCard } from "@/components/composite/table-card-list";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ReplacementOrderItemCardProps = {
  item: SoftItem | SoftItemUi;
  itemCategory: ItemCategoryUi;
};

const QC = LOCALE_KEYS.application.replacementOrder;
const CK = LOCALE_KEYS.common;
const RD_SKETCH = LOCALE_KEYS.rd.sketch;
const INV = LOCALE_KEYS.inventory;

function getQualifyHtml(item: SoftItem | SoftItemUi): string | undefined {
  return item.fabricCategorySketch?.qualify ?? item.sketch?.qualify;
}

export function ReplacementOrderItemCard({
  item,
}: ReplacementOrderItemCardProps) {
  const qualifyHtml = getQualifyHtml(item);

  return (
    <TableItemCard
      title={`${item.code} — ${item.name}`}
      fields={[
        {
          label: translateKey(QC.labels.importedQuantity),
          value: String(item.importedQuantity),
        },
        {
          label: translateKey(QC.labels.failedQuantity),
          value: String(item.failedQuantity),
        },
        {
          label: translateKey(INV.item.labels.warehouseName),
          value: item.warehouseName,
        },
        {
          label: translateKey(RD_SKETCH.labels.qualify),
          value: (
            <RichTextDisplay
              html={qualifyHtml}
              emptyFallback={translateKey(CK.noData)}
            />
          ),
        },
        {
          label: translateKey(QC.labels.note),
          value: (
            <RichTextDisplay
              html={item.note}
              emptyFallback={translateKey(CK.noData)}
            />
          ),
        },
      ]}
    />
  );
}
