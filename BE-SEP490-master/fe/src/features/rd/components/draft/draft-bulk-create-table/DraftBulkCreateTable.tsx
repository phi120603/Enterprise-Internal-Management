import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { FormField } from "@/components/composite/form/form-field";
import { SelectFormField } from "@/components/composite/form/select-form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type SelectOption } from "@/components/composite/select-field";
import { type DraftRow } from "@/entities/draft";
import { type DraftBulkCreateRow } from "@/features/rd/hooks/draft";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./DraftBulkCreateTable.module.css";
import { DRAFT_BULK_CREATE_TABLE_COLUMNS } from "./draftBulkCreateTable.columns";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

const DRAFT_HEADERS = [
  { key: "name", label: RD.draft.labels.name },
  { key: "collectionId", label: RD.draft.labels.collection },
  { key: "description", label: RD.draft.labels.description },
] as const;

type DraftBulkCreateTableProps = {
  rows: DraftBulkCreateRow[];
  collectionOptions: SelectOption<string>[];
  loadingCollections?: boolean;
  onCellChange: (
    rowIndex: number,
    field: keyof DraftRow,
    value: string,
  ) => void;
  onCellBlur: (rowIndex: number, field: keyof DraftRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function DraftBulkCreateTable({
  rows,
  collectionOptions,
  loadingCollections = false,
  onCellChange,
  onCellBlur,
  onRemoveRow,
  submitting = false,
}: DraftBulkCreateTableProps) {
  const columns = DRAFT_BULK_CREATE_TABLE_COLUMNS;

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

            {DRAFT_HEADERS.map((header) => (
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
            rows.map((row, rowIndex) => {
              const availableOptions = collectionOptions.filter(
                (o) =>
                  o.value === row.data.collectionId ||
                  !rows.some(
                    (r, i) => i !== rowIndex && r.data.collectionId === o.value,
                  ),
              );

              return (
                <Table.Row key={rowIndex}>
                  {/* STT */}
                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {rowIndex + 1}
                    </Text>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <FormField
                        id={`row-${rowIndex}-name`}
                        value={row.data.name}
                        onChange={(e) =>
                          onCellChange(rowIndex, "name", e.target.value)
                        }
                        onBlur={() => onCellBlur(rowIndex, "name")}
                        error={row.touched.name ? row.errors.name : undefined}
                        disabled={submitting}
                        className={styles.cellInput}
                        required
                      />
                    </div>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <SelectFormField<string>
                        id={`row-${rowIndex}-collectionId`}
                        options={availableOptions}
                        value={
                          collectionOptions.find(
                            (o) => o.value === row.data.collectionId,
                          ) ?? null
                        }
                        onChange={(option) =>
                          onCellChange(
                            rowIndex,
                            "collectionId",
                            option?.value ?? "",
                          )
                        }
                        error={
                          row.touched.collectionId
                            ? row.errors.collectionId
                            : undefined
                        }
                        message={translateKey(
                          RD.draft.labels.collectionFilterHint,
                        )}
                        fullWidth
                        selectProps={{
                          onBlur: () => onCellBlur(rowIndex, "collectionId"),
                          isLoading: loadingCollections,
                          isDisabled: submitting || loadingCollections,
                          noOptionsMessage: () =>
                            translateKey(RD.draft.labels.noCollectionOptions),
                          menuPortalTarget,
                          menuPosition: "fixed",
                        }}
                        required
                      />
                    </div>
                  </Table.Cell>

                  <Table.Cell noPadding>
                    <div className={styles.cellWrapper}>
                      <RichTextareaFormField
                        id={`row-${rowIndex}-description`}
                        value={row.data.description}
                        onChange={(value) =>
                          onCellChange(rowIndex, "description", value)
                        }
                        onBlur={() => onCellBlur(rowIndex, "description")}
                        error={
                          row.touched.description
                            ? row.errors.description
                            : undefined
                        }
                        maxLength={1000}
                        minHeight={100}
                        maxHeight={250}
                        toolbarWrap={false}
                      />
                    </div>
                  </Table.Cell>

                  {/* Actions */}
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
              );
            })
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
