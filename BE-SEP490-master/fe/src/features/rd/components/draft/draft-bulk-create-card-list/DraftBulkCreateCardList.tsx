import { useState } from "react";
import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { type SelectOption } from "@/components/composite/select-field";
import { type DraftRow } from "@/entities/draft";
import { type DraftBulkCreateRow } from "@/features/rd/hooks/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DraftBulkCreateEditModal } from "./draft-bulk-create-edit-modal";
import styles from "./DraftBulkCreateCardList.module.css";
import { RichTextDisplay } from "@/components/composite/rich-text-display";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type DraftBulkCreateCardListProps = {
  rows: DraftBulkCreateRow[];
  collectionOptions: SelectOption<string>[];
  loadingCollections?: boolean;
  onSaveRow: (rowIndex: number, data: DraftRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function DraftBulkCreateCardList({
  rows,
  collectionOptions,
  loadingCollections = false,
  onSaveRow,
  onRemoveRow,
  submitting = false,
}: DraftBulkCreateCardListProps) {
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
                label: translateKey(RD.draft.labels.collection),
                value:
                  collectionOptions.find(
                    (o) => o.value === row.data.collectionId,
                  )?.label || "—",
              },
              {
                label: translateKey(RD.draft.labels.description),
                value: row.data.description ? (
                  <RichTextDisplay html={row.data.description} />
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
        <DraftBulkCreateEditModal
          open={true}
          rowIndex={editingIndex}
          initialData={rows[editingIndex].data}
          collectionOptions={collectionOptions.filter(
            (o) =>
              o.value === rows[editingIndex].data.collectionId ||
              !rows.some(
                (r, i) => i !== editingIndex && r.data.collectionId === o.value,
              ),
          )}
          loadingCollections={loadingCollections}
          onSave={onSaveRow}
          onClose={() => setEditingIndex(null)}
        />
      )}
    </>
  );
}
