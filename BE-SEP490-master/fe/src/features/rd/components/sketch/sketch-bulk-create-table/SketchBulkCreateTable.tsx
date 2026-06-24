import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { FormField } from "@/components/composite/form/form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_SIZES, TEXT_TONES } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type SketchRow } from "@/entities/sketch";
import { type SketchBulkCreateRow } from "@/features/rd/hooks/sketch";
import { type SelectOption } from "@/components/composite/select-field";
import { LOCALE_KEYS } from "@/locales";
import { translateKey } from "@/lib";
import styles from "./SketchBulkCreateTable.module.css";
import { SKETCH_BULK_CREATE_TABLE_COLUMNS } from "./sketchBulkCreateTable.columns";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

type SketchEditableField = Exclude<keyof SketchRow, "fabrics">;

type SketchBulkCreateTableProps = {
  rows: SketchBulkCreateRow[];
  draftOptions: SelectOption<string>[];
  loadingDraftOptions?: boolean;
  onCellChange: (
    rowIndex: number,
    field: SketchEditableField,
    value: string,
  ) => void;
  onCellBlur: (rowIndex: number, field: SketchEditableField) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

const SKETCH_HEADERS: {
  key: SketchEditableField;
  label: string;
}[] = [
  { key: "name", label: RD.sketch.labels.name },
  { key: "type", label: RD.sketch.labels.type },
  { key: "qualify", label: RD.sketch.labels.qualify },
  { key: "draftId", label: RD.sketch.labels.draft },
  { key: "note", label: RD.sketch.labels.notes },
];

export function SketchBulkCreateTable({
  rows,
  draftOptions,
  loadingDraftOptions = false,
  onCellChange,
  onCellBlur,
  onRemoveRow,
  submitting = false,
}: SketchBulkCreateTableProps) {
  const columns = SKETCH_BULK_CREATE_TABLE_COLUMNS;
  const menuPortalTarget =
    typeof document !== "undefined" ? document.body : undefined;

  return (
    <Table.Wrapper scrollX>
      <Table columns={columns} responsiveColumns={false}>
        <Table.Header sticky>
          <Table.Row hoverable={false}>
            <Table.Head align={TABLE_CELL_ALIGN.center}>
              <Heading
                level={TABLE_TYPOGRAPHY.header.level}
                weight={TABLE_TYPOGRAPHY.header.weight}
              >
                {translateKey(CK.indexColumn)}
              </Heading>
            </Table.Head>

            {SKETCH_HEADERS.map((header) => (
              <Table.Head key={header.key}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(header.label)}
                </Heading>
              </Table.Head>
            ))}

            <Table.Head align={TABLE_CELL_ALIGN.center}>
              <Heading
                level={TABLE_TYPOGRAPHY.header.level}
                weight={TABLE_TYPOGRAPHY.header.weight}
              >
                {translateKey(CK.actionsColumn)}
              </Heading>
            </Table.Head>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {rows.length === 0 ? (
            <TableFallbackRow
              colSpan={columns.length}
              message={translateKey(CK.noData)}
            />
          ) : (
            rows.map((row, rowIndex) => (
              <Table.Row key={rowIndex}>
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {rowIndex + 1}
                  </Text>
                </Table.Cell>

                {SKETCH_HEADERS.map((header) => (
                  <Table.Cell key={header.key} noPadding>
                    <div className={styles.cellWrapper}>
                      {header.key === "draftId" ? (
                        <SelectFormField<string>
                          id={`sketch-row-${rowIndex}-${header.key}`}
                          options={draftOptions}
                          value={
                            draftOptions.find(
                              (option) => option.value === row.data.draftId,
                            ) ?? null
                          }
                          onChange={(option) =>
                            onCellChange(
                              rowIndex,
                              "draftId",
                              option?.value ?? "",
                            )
                          }
                          error={
                            row.touched[header.key]
                              ? row.errors[header.key]
                              : undefined
                          }
                          message={translateKey(
                            RD.sketch.labels.draftFilterHint,
                          )}
                          fullWidth
                          selectProps={{
                            placeholder: translateKey(
                              RD.sketch.labels.selectDraftPlaceholder,
                            ),
                            onBlur: () => onCellBlur(rowIndex, "draftId"),
                            noOptionsMessage: () =>
                              translateKey(RD.sketch.labels.noDraftOptions),
                            isLoading: loadingDraftOptions,
                            isDisabled: submitting || loadingDraftOptions,
                            className: styles.cellSelect,
                            menuPortalTarget,
                            menuPosition: "fixed",
                          }}
                          required
                        />
                      ) : header.key === "qualify" ? (
                        <RichTextareaFormField
                          id={`sketch-row-${rowIndex}-${header.key}`}
                          value={row.data.qualify}
                          onChange={(value) =>
                            onCellChange(rowIndex, "qualify", value)
                          }
                          onBlur={() => onCellBlur(rowIndex, "qualify")}
                          error={
                            row.touched["qualify"]
                              ? row.errors["qualify"]
                              : undefined
                          }
                          placeholder={translateKey(
                            RD.sketch.labels.qualifyPlaceholder,
                          )}
                          maxLength={1000}
                          minHeight={100}
                          maxHeight={250}
                          toolbarWrap={false}
                        />
                      ) : header.key === "note" ? (
                        <RichTextareaFormField
                          id={`sketch-row-${rowIndex}-${header.key}`}
                          value={row.data.note}
                          onChange={(value) =>
                            onCellChange(rowIndex, "note", value)
                          }
                          onBlur={() => onCellBlur(rowIndex, "note")}
                          error={
                            row.touched["note"] ? row.errors["note"] : undefined
                          }
                          placeholder={translateKey(RD.sketch.labels.notes)}
                          maxLength={1000}
                          minHeight={100}
                          maxHeight={250}
                          toolbarWrap={false}
                        />
                      ) : (
                        <FormField
                          id={`sketch-row-${rowIndex}-${header.key}`}
                          value={row.data[header.key]}
                          onChange={(e) =>
                            onCellChange(rowIndex, header.key, e.target.value)
                          }
                          onBlur={() => onCellBlur(rowIndex, header.key)}
                          error={
                            row.touched[header.key]
                              ? row.errors[header.key]
                              : undefined
                          }
                          disabled={submitting}
                          required
                        />
                      )}
                    </div>
                  </Table.Cell>
                ))}

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <div className={styles.actionsCell}>
                    {row.rowError && (
                      <Text textSize={TEXT_SIZES.xs} tone={TEXT_TONES.danger}>
                        {row.rowError}
                      </Text>
                    )}
                    <Button
                      variant={BUTTON_VARIANTS.danger}
                      onClick={() => onRemoveRow(rowIndex)}
                      disabled={submitting}
                    >
                      {translateKey(MSG.system.deleteAction)}
                    </Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
