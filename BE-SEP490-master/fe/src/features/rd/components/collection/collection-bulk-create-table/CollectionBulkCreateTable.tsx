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
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { TABLE_CELL_ALIGN as ALIGN } from "@/components/composite/table";
import { type SelectOption } from "@/components/composite/select-field";
import { type CollectionRow } from "@/entities/collection";
import { type CollectionBulkCreateRow } from "@/features/rd/hooks/collection";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./CollectionBulkCreateTable.module.css";
import { COLLECTION_BULK_CREATE_TABLE_COLUMNS } from "./collectionBulkCreateTable.columns";

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;
const MSG = LOCALE_KEYS.messages;

const COLLECTION_HEADERS = [
  { key: "plan", label: RD.collection.labels.plan },
  { key: "name", label: RD.collection.labels.name },
  { key: "code", label: RD.collection.labels.code },
] as const;

type CollectionBulkCreateTableProps = {
  rows: CollectionBulkCreateRow[];
  planOptions: SelectOption<string>[];
  loadingPlans?: boolean;
  onCellChange: (
    rowIndex: number,
    field: keyof CollectionRow,
    value: string,
  ) => void;
  onCellBlur: (rowIndex: number, field: keyof CollectionRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function CollectionBulkCreateTable({
  rows,
  planOptions,
  loadingPlans = false,
  onCellChange,
  onCellBlur,
  onRemoveRow,
  submitting = false,
}: CollectionBulkCreateTableProps) {
  const columns = COLLECTION_BULK_CREATE_TABLE_COLUMNS;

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

            {COLLECTION_HEADERS.map((header) => (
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
                {/* STT */}
                <Table.Cell align={ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {rowIndex + 1}
                  </Text>
                </Table.Cell>

                <Table.Cell noPadding>
                  <div className={styles.cellWrapper}>
                    <SelectFormField<string>
                      id={`row-${rowIndex}-planId`}
                      options={planOptions}
                      value={
                        planOptions.find((o) => o.value === row.data.planId) ??
                        null
                      }
                      onChange={(option) =>
                        onCellChange(rowIndex, "planId", option?.value ?? "")
                      }
                      error={row.touched.planId ? row.errors.planId : undefined}
                      fullWidth
                      selectProps={{
                        onBlur: () => onCellBlur(rowIndex, "planId"),
                        isLoading: loadingPlans,
                        isDisabled: submitting || loadingPlans,
                        noOptionsMessage: () =>
                          translateKey(RD.collection.labels.noPlanOptions),
                        menuPortalTarget,
                        menuPosition: "fixed",
                      }}
                      required
                    />
                  </div>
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
                    <FormField
                      id={`row-${rowIndex}-code`}
                      value={row.data.code}
                      onChange={(e) =>
                        onCellChange(rowIndex, "code", e.target.value)
                      }
                      onBlur={() => onCellBlur(rowIndex, "code")}
                      error={row.touched.code ? row.errors.code : undefined}
                      disabled={submitting}
                      className={styles.cellInput}
                      required
                    />
                  </div>
                </Table.Cell>

                {/* Actions */}
                <Table.Cell align={ALIGN.center}>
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
