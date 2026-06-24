import { useState } from "react";
import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { type SelectOption } from "@/components/composite/select-field";
import { type FabricCategorySketchRow } from "@/entities/sketch";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  type FabricCategorySketchRowErrors,
  type FabricCategorySketchRowTouched,
} from "@/features/rd/utils";
import { FabricCategorySketchEditModal } from "./fabric-category-sketch-edit-modal";
import styles from "./FabricCategorySketchCardList.module.css";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type FabricCategorySketchCardListProps = {
  rows: FabricCategorySketchRow[];
  errors: FabricCategorySketchRowErrors[];
  touched: FabricCategorySketchRowTouched[];
  onSaveRow: (rowIndex: number, updatedRow: FabricCategorySketchRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  fabricOptions: SelectOption<string>[];
  loadingFabrics?: boolean;
  disabled?: boolean;
};

export function FabricCategorySketchCardList({
  rows,
  errors,
  touched,
  onSaveRow,
  onRemoveRow,
  fabricOptions,
  loadingFabrics = false,
  disabled = false,
}: FabricCategorySketchCardListProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  return (
    <>
      <TableCardList
        data={rows}
        emptyMessage={translateKey(CK.noData)}
        loadingMessage={translateKey(CK.loading)}
        renderCard={(row, rowIndex) => {
          const rowErrors = errors[rowIndex] ?? {};
          const rowTouched = touched[rowIndex] ?? {};

          const fabricLabel =
            fabricOptions.find((o) => o.value === row.fabricCategoryId)
              ?.label ?? `#${rowIndex + 1}`;

          const hasErrors =
            (rowTouched.fabricCategoryId && !!rowErrors.fabricCategoryId) ||
            (rowTouched.quantity && !!rowErrors.quantity) ||
            (rowTouched.unit && !!rowErrors.unit);

          return (
            <TableItemCard
              key={rowIndex}
              title={fabricLabel}
              fields={[
                {
                  label: translateKey(RD.sketch.labels.quantity),
                  value: row.quantity || "—",
                },
                {
                  label: translateKey(RD.sketch.labels.unit),
                  value: row.unit || "—",
                },
                {
                  label: translateKey(RD.sketch.labels.qualify),
                  value: row.qualify ? (
                    <RichTextDisplay html={row.qualify} />
                  ) : (
                    "—"
                  ),
                },
                {
                  label: translateKey(RD.sketch.labels.notes),
                  value: row.note ? <RichTextDisplay html={row.note} /> : "—",
                },
              ]}
              action={
                <div className={styles.cardActions}>
                  {hasErrors && (
                    <div className={styles.errorList}>
                      {rowTouched.fabricCategoryId &&
                        rowErrors.fabricCategoryId && (
                          <Text
                            textSize={TEXT_SIZES.xs}
                            tone={TEXT_TONES.danger}
                          >
                            {rowErrors.fabricCategoryId}
                          </Text>
                        )}
                      {rowTouched.quantity &&
                        rowErrors.quantity && (
                          <Text
                            textSize={TEXT_SIZES.xs}
                            tone={TEXT_TONES.danger}
                          >
                            {rowErrors.quantity}
                          </Text>
                        )}
                      {rowTouched.unit && rowErrors.unit && (
                        <Text textSize={TEXT_SIZES.xs} tone={TEXT_TONES.danger}>
                          {rowErrors.unit}
                        </Text>
                      )}
                    </div>
                  )}
                  <div className={styles.actionButtons}>
                    <Button
                      onClick={() => setEditingIndex(rowIndex)}
                      disabled={disabled}
                    >
                      {translateKey(CK.detailButton)}
                    </Button>
                    <Button
                      variant={BUTTON_VARIANTS.danger}
                      onClick={() => onRemoveRow(rowIndex)}
                      disabled={disabled}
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
        <FabricCategorySketchEditModal
          open={true}
          rowIndex={editingIndex}
          initialData={rows[editingIndex]}
          onSave={onSaveRow}
          onClose={() => setEditingIndex(null)}
          fabricOptions={fabricOptions.filter(
            (o) =>
              o.value === rows[editingIndex].fabricCategoryId ||
              !rows.some(
                (r, i) => i !== editingIndex && r.fabricCategoryId === o.value,
              ),
          )}
          loadingFabrics={loadingFabrics}
          disabled={disabled}
        />
      )}
    </>
  );
}
