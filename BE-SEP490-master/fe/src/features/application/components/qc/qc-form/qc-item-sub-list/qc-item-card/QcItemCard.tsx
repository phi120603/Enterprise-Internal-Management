import { Button } from "@/components/composite/button";
import { TableItemCard } from "@/components/composite/table-card-list";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { type QcItemFormData } from "@/features/application/entities/qc";
import { useDisclosure } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { QcItemEditModal } from "./qc-item-edit-modal";

type QcItemCardProps = {
  item: QcItemFormData;
  index: number;
  onPassedQuantityChange: (index: number, value: number) => void;
  onNoteChange: (index: number, value: string) => void;
};

const QC = LOCALE_KEYS.application.qc;
const CK = LOCALE_KEYS.common;
const RD_SKETCH = LOCALE_KEYS.rd.sketch;
const INV = LOCALE_KEYS.inventory;

export function QcItemCard({
  item,
  index,
  onPassedQuantityChange,
  onNoteChange,
}: QcItemCardProps) {
  const { open, openFn, closeFn } = useDisclosure();

  return (
    <>
      <TableItemCard
        title={`${item.code} - ${item.name}`}
        fields={[
          {
            label: translateKey(INV.item.labels.code),
            value: item.code,
          },
          {
            label: translateKey(INV.item.labels.name),
            value: item.name,
          },
          {
            label: translateKey(RD_SKETCH.labels.qualify),
            value: item.qualify ?? "-",
          },
          {
            label: translateKey(QC.labels.importedQuantity),
            value: String(item.importedQuantity),
          },
          {
            label: translateKey(QC.labels.passedQuantity),
            value: String(item.passedQuantity),
          },
          {
            label: translateKey(QC.labels.failedQuantity),
            value: String(item.failedQuantity),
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
        action={
          <Button type="button" onClick={openFn}>
            {translateKey(CK.updateAction)}
          </Button>
        }
      />

      <QcItemEditModal
        open={open}
        index={index}
        initialData={item}
        onSave={(data: QcItemFormData) => {
          onPassedQuantityChange(index, data.passedQuantity);
          onNoteChange(index, data.note ?? "");
        }}
        onClose={closeFn}
      />
    </>
  );
}
