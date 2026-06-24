import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button, BUTTON_VARIANTS } from "@/components/composite/button";
import { Text, TEXT_TONES, TEXT_SIZES } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { FormField } from "@/components/composite/form/form-field";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { TABLE_CELL_ALIGN as ALIGN } from "@/components/composite/table";
import {
  type FabricRow,
  FABRIC_MAX_LENGTH,
} from "@/features/tag/entities/fabric";
import { type FabricBulkCreateRow } from "@/features/tag/hooks/fabric";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./FabricBulkCreateTable.module.css";
import { FABRIC_BULK_CREATE_TABLE_COLUMNS } from "./fabricBulkCreateTable.columns";

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;
const MSG = LOCALE_KEYS.messages;

const FABRIC_HEADERS = [
  { key: "name", label: TAG.fabric.labels.name },
  { key: "code", label: TAG.fabric.labels.code },
  { key: "material", label: TAG.fabric.labels.material },
  { key: "note", label: TAG.fabric.labels.notes },
] as const;

type FabricBulkCreateTableProps = {
  rows: FabricBulkCreateRow[];
  onCellChange: (
    rowIndex: number,
    field: keyof FabricRow,
    value: string,
  ) => void;
  onCellBlur: (rowIndex: number, field: keyof FabricRow) => void;
  onRemoveRow: (rowIndex: number) => void;
  submitting?: boolean;
};

export function FabricBulkCreateTable({
  rows,
  onCellChange,
  onCellBlur,
  onRemoveRow,
  submitting = false,
}: FabricBulkCreateTableProps) {
  const columns = FABRIC_BULK_CREATE_TABLE_COLUMNS;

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

            {FABRIC_HEADERS.map((header) => (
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
                    <FormField
                      id={`row-${rowIndex}-name`}
                      value={row.data.name}
                      onChange={(e) =>
                        onCellChange(rowIndex, "name", e.target.value)
                      }
                      onBlur={() => onCellBlur(rowIndex, "name")}
                      error={row.touched.name ? row.errors.name : undefined}
                      disabled={submitting}
                      maxLength={FABRIC_MAX_LENGTH.name}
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
                      maxLength={FABRIC_MAX_LENGTH.code}
                      className={styles.cellInput}
                      required
                    />
                  </div>
                </Table.Cell>

                <Table.Cell noPadding>
                  <div className={styles.cellWrapper}>
                    <FormField
                      id={`row-${rowIndex}-material`}
                      value={row.data.material}
                      onChange={(e) =>
                        onCellChange(rowIndex, "material", e.target.value)
                      }
                      onBlur={() => onCellBlur(rowIndex, "material")}
                      error={
                        row.touched.material ? row.errors.material : undefined
                      }
                      disabled={submitting}
                      maxLength={FABRIC_MAX_LENGTH.material}
                      className={styles.cellInput}
                      required
                    />
                  </div>
                </Table.Cell>

                <Table.Cell noPadding>
                  <div className={styles.cellWrapper}>
                    <RichTextareaFormField
                      id={`row-${rowIndex}-note`}
                      value={row.data.note}
                      onChange={(value) =>
                        onCellChange(rowIndex, "note", value)
                      }
                      onBlur={() => onCellBlur(rowIndex, "note")}
                      error={row.touched.note ? row.errors.note : undefined}
                      minHeight={100}
                      maxHeight={250}
                      maxLength={FABRIC_MAX_LENGTH.note}
                      toolbarWrap={false}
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
