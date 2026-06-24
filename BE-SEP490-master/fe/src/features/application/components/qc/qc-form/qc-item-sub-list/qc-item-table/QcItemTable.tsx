import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { FormField } from "@/components/composite/form/form-field";
import { INPUT_HEIGHTS } from "@/components/composite/input";
import { RichTextareaFormField } from "@/components/composite/form/rich-textarea-form-field";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type QcItemFormData } from "@/features/application/entities/qc";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getQcItemTableColumns } from "./qcItemTable.columns";
import styles from "./QcItemTable.module.css";

export type QcItemTableProps = {
  items: QcItemFormData[];
  onPassedQuantityChange: (index: number, value: number) => void;
  onNoteChange: (index: number, value: string) => void;
};

const QC = LOCALE_KEYS.application.qc;
const INV = LOCALE_KEYS.inventory;
const RD_SKETCH = LOCALE_KEYS.rd.sketch;
const CK = LOCALE_KEYS.common;

const ITEM_HEADERS = [
  { key: "code" as const, label: INV.item.labels.code, align: undefined },
  { key: "name" as const, label: INV.item.labels.name, align: undefined },
  {
    key: "qualify" as const,
    label: RD_SKETCH.labels.qualify,
    align: undefined,
  },
  {
    key: "importedQuantity" as const,
    label: QC.labels.importedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "passedQuantity" as const,
    label: QC.labels.passedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "failedQuantity" as const,
    label: QC.labels.failedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "note" as const,
    label: QC.labels.note,
    align: undefined,
  },
] as const;

export function QcItemTable({
  items,
  onPassedQuantityChange,
  onNoteChange,
}: QcItemTableProps) {
  const columns = getQcItemTableColumns();

  return (
    <Table.Wrapper scrollX>
      <Table columns={columns} responsiveColumns={false}>
        <Table.Header sticky>
          <Table.Row hoverable={false}>
            {ITEM_HEADERS.map((header) => (
              <Table.Head key={header.key} align={header.align}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(header.label)}
                </Heading>
              </Table.Head>
            ))}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {items.length === 0 ? (
            <TableFallbackRow
              colSpan={ITEM_HEADERS.length}
              message={translateKey(CK.noData)}
            />
          ) : (
            items.map((item, index) => (
              <Table.Row key={item.itemId ?? item.code}>
                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                    weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                  >
                    {item.code}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.name}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <RichTextDisplay html={item.qualify} emptyFallback="-" />
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.importedQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <FormField
                    id={`passedQuantity-${index}`}
                    type="number"
                    min={0}
                    max={item.importedQuantity}
                    value={item.passedQuantity}
                    onChange={(e) =>
                      onPassedQuantityChange(index, Number(e.target.value))
                    }
                    className={styles.quantityInput}
                    inputHeight={INPUT_HEIGHTS.sm}
                  />
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.failedQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <RichTextareaFormField
                    id={`note-${index}`}
                    value={item.note ?? ""}
                    onChange={(value) => onNoteChange(index, value)}
                    fullWidth
                  />
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
