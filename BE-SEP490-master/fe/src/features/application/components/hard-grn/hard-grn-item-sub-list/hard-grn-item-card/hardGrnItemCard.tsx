import { type SoftItem, type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import { TableItemCard } from "@/components/composite/table-card-list";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type HardGrnItemCardProps = {
  item: SoftItem | SoftItemUi;
  itemCategory: ItemCategoryUi;
};

const HARD_GRN = LOCALE_KEYS.application.hardGrn;
const CK = LOCALE_KEYS.common;
const RD_SKETCH = LOCALE_KEYS.rd.sketch;
const INV = LOCALE_KEYS.inventory;

function getQualifyHtml(item: SoftItem | SoftItemUi): string | undefined {
  return item.fabricCategorySketch?.qualify ?? item.sketch?.qualify;
}

export function HardGrnItemCard({ item }: HardGrnItemCardProps) {
  const qualifyHtml = getQualifyHtml(item);

  return (
    <TableItemCard
      title={`${item.code} - ${item.name}`}
      fields={[
        {
          label: translateKey(HARD_GRN.labels.importedQuantity),
          value: String(item.importedQuantity),
        },
        {
          label: translateKey(HARD_GRN.labels.passedQuantity),
          value: String(item.passedQuantity),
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
          label: translateKey(HARD_GRN.labels.note),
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
