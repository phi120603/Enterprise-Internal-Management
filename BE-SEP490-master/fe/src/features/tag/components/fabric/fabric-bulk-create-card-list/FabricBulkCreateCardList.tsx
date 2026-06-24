import { useState } from "react";
import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { type FabricRow } from "@/features/tag/entities/fabric";
import { type FabricBulkCreateRow } from "@/features/tag/hooks/fabric";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { FabricBulkCreateEditModal } from "./fabric-bulk-create-edit-modal";
import styles from "./FabricBulkCreateCardList.module.css";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;
const MSG = LOCALE_KEYS.messages;

type FabricBulkCreateCardListProps = {
  rows: FabricBulkCreateRow[];
  onSaveRow: (rowIndex: number, data: FabricRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function FabricBulkCreateCardList({
  rows,
  onSaveRow,
  onRemoveRow,
  submitting = false,
}: FabricBulkCreateCardListProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <>
      <TableCardList
        data={rows}
        emptyMessage={translateKey(CK.noData)}
        loadingMessage={translateKey(CK.loading)}
        renderCard={(row, rowIndex) => (
          <TableItemCard
            key={rowIndex}
            title={row.data.name || `#${rowIndex + 1}`}
            fields={[
              {
                label: translateKey(TAG.fabric.labels.code),
                value: row.data.code || "—",
              },
              {
                label: translateKey(TAG.fabric.labels.material),
                value: row.data.material || "—",
              },
              {
                label: translateKey(TAG.fabric.labels.notes),
                value: row.data.note ? (
                  <RichTextDisplay html={row.data.note} />
                ) : (
                  "—"
                ),
              },
            ]}
            action={
              <div className={styles.cardActions}>
                {row.rowError && (
                  <Text textSize={TEXT_SIZES.xs} tone={TEXT_TONES.danger}>
                    {row.rowError}
                  </Text>
                )}
                {(Object.entries(row.errors) as [string, string | undefined][])
                  .filter(
                    ([field, err]) =>
                      !!err && !!row.touched[field as keyof typeof row.touched],
                  )
                  .map(([field, err]) => (
                    <Text
                      key={field}
                      textSize={TEXT_SIZES.xs}
                      tone={TEXT_TONES.danger}
                    >
                      {err}
                    </Text>
                  ))}
                <div className={styles.actionButtons}>
                  <Button
                    onClick={() => setEditingIndex(rowIndex)}
                    disabled={submitting}
                  >
                    {translateKey(CK.detailButton)}
                  </Button>
                  <Button
                    variant={BUTTON_VARIANTS.danger}
                    onClick={() => onRemoveRow(rowIndex)}
                    disabled={submitting}
                  >
                    {translateKey(MSG.system.deleteAction)}
                  </Button>
                </div>
              </div>
            }
          />
        )}
      />

      {editingIndex !== null && (
        <FabricBulkCreateEditModal
          open={true}
          rowIndex={editingIndex}
          initialData={rows[editingIndex].data}
          onSave={onSaveRow}
          onClose={() => setEditingIndex(null)}
        />
      )}
    </>
  );
}
