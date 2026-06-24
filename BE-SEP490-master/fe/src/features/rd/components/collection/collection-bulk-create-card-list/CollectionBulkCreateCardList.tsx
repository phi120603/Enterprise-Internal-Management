import { useState } from "react";
import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { type SelectOption } from "@/components/composite/select-field";
import { type CollectionRow } from "@/entities/collection";
import { type CollectionBulkCreateRow } from "@/features/rd/hooks/collection";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { CollectionBulkCreateEditModal } from "./collection-bulk-create-edit-modal";
import styles from "./CollectionBulkCreateCardList.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type CollectionBulkCreateCardListProps = {
  rows: CollectionBulkCreateRow[];
  planOptions: SelectOption<string>[];
  loadingPlans?: boolean;
  onSaveRow: (rowIndex: number, data: CollectionRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function CollectionBulkCreateCardList({
  rows,
  planOptions,
  loadingPlans = false,
  onSaveRow,
  onRemoveRow,
  submitting = false,
}: CollectionBulkCreateCardListProps) {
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
                label: translateKey(RD.collection.labels.plan),
                value:
                  planOptions.find((o) => o.value === row.data.planId)?.label ??
                  "—",
              },
              {
                label: translateKey(RD.collection.labels.code),
                value: row.data.code || "—",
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
        <CollectionBulkCreateEditModal
          open={true}
          rowIndex={editingIndex}
          initialData={rows[editingIndex].data}
          planOptions={planOptions}
          loadingPlans={loadingPlans}
          onSave={onSaveRow}
          onClose={() => setEditingIndex(null)}
        />
      )}
    </>
  );
}
