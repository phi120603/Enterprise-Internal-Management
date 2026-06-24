import { useState } from "react";
import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { type SelectOption } from "@/components/composite/select-field";
import { type SketchRow } from "@/entities/sketch";
import { type SketchBulkCreateRow } from "@/features/rd/hooks/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { SketchBulkCreateEditModal } from "./sketch-bulk-create-edit-modal";
import styles from "./SketchBulkCreateCardList.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type SketchBulkCreateCardListProps = {
  rows: SketchBulkCreateRow[];
  draftOptions: SelectOption<string>[];
  loadingDraftOptions?: boolean;
  onSaveRow: (rowIndex: number, data: SketchRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function SketchBulkCreateCardList({
  rows,
  draftOptions,
  loadingDraftOptions = false,
  onSaveRow,
  onRemoveRow,
  submitting = false,
}: SketchBulkCreateCardListProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <>
      <TableCardList
        data={rows}
        emptyMessage={translateKey(CK.noData)}
        loadingMessage={translateKey(CK.loading)}
        renderCard={(row, rowIndex) => {
          const draftLabel =
            draftOptions.find((o) => o.value === row.data.draftId)?.label ||
            "—";

          return (
            <TableItemCard
              key={rowIndex}
              title={row.data.name || `#${rowIndex + 1}`}
              fields={[
                {
                  label: translateKey(RD.sketch.labels.type),
                  value: row.data.type || "—",
                },
                {
                  label: translateKey(RD.sketch.labels.draft),
                  value: draftLabel,
                },
                {
                  label: translateKey(RD.sketch.labels.qualify),
                  value: row.data.qualify ? (
                    <RichTextDisplay html={row.data.qualify} />
                  ) : (
                    "—"
                  ),
                },
                {
                  label: translateKey(RD.sketch.labels.notes),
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
                  {(
                    Object.entries(row.errors) as [string, string | undefined][]
                  )
                    .filter(
                      ([field, err]) =>
                        !!err &&
                        !!row.touched[field as keyof typeof row.touched],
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
          );
        }}
      />

      {editingIndex !== null && (
        <SketchBulkCreateEditModal
          open={true}
          rowIndex={editingIndex}
          initialData={rows[editingIndex].data}
          draftOptions={draftOptions}
          loadingDraftOptions={loadingDraftOptions}
          onSave={onSaveRow}
          onClose={() => setEditingIndex(null)}
        />
      )}
    </>
  );
}
