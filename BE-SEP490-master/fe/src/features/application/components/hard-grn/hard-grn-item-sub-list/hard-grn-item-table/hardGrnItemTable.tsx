import { useState } from "react";
import { type SoftItem, type SoftItemUi } from "@/entities/soft-item";
import { type ItemCategoryUi } from "@/entities/item";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Heading } from "@/components/typography/heading";
import { Text, TEXT_WEIGHTS } from "@/components/typography/text";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getHardGrnItemTableColumns } from "./hardGrnItemTable.columns";
import styles from "./HardGrnItemTable.module.css";

export type HardGrnItemTableProps = {
  items: Array<SoftItem | SoftItemUi>;
  itemCategory: ItemCategoryUi;
};

const HARD_GRN = LOCALE_KEYS.application.hardGrn;
const CK = LOCALE_KEYS.common;
const RD_SKETCH = LOCALE_KEYS.rd.sketch;
const INV = LOCALE_KEYS.inventory;

function getQualify(item: SoftItem | SoftItemUi): string {
  return item.fabricCategorySketch?.qualify ?? item.sketch?.qualify ?? "";
}

const ITEM_HEADERS = [
  { key: "code" as const, label: INV.item.labels.code, align: undefined },
  { key: "name" as const, label: INV.item.labels.name, align: undefined },
  {
    key: "qualify" as const,
    label: RD_SKETCH.labels.qualify,
    align: undefined,
  },
  {
    key: "unitPrice" as const,
    label: LOCALE_KEYS.application.softGrn.labels.unitPrice,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "importedQuantity" as const,
    label: HARD_GRN.labels.importedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "passedQuantity" as const,
    label: HARD_GRN.labels.passedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "warehouseName" as const,
    label: INV.item.labels.warehouseName,
    align: undefined,
  },
  { key: "note" as const, label: HARD_GRN.labels.note, align: undefined },
];

export function HardGrnItemTable({ items }: HardGrnItemTableProps) {
  // Only show items with at least 1 passed quantity
  const filteredItems = items.filter((item) => (item.passedQuantity ?? 0) > 0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem =
    selectedIndex !== null ? (filteredItems[selectedIndex] ?? null) : null;

  function handleRowClick(index: number) {
    setSelectedIndex((prev) => (prev === index ? null : index));
  }

  const columns = getHardGrnItemTableColumns();

  return (
    <div className={styles.container}>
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
            {filteredItems.length === 0 ? (
              <TableFallbackRow
                colSpan={ITEM_HEADERS.length}
                message={translateKey(HARD_GRN.errors.emptyItems)}
              />
            ) : (
              filteredItems.map((item, index) => (
                <Table.Row
                  key={item.itemId ?? item.code}
                  onClick={() => handleRowClick(index)}
                  style={{
                    cursor: "pointer",
                    background:
                      selectedIndex === index
                        ? "var(--color-surface-raised)"
                        : undefined,
                  }}
                >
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
                    <RichTextDisplay
                      html={getQualify(item)}
                      emptyFallback="-"
                    />
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {new Intl.NumberFormat("vi-VN", {
                        style: "currency",
                        currency: "VND",
                      }).format((item as any).unitPrice ?? 0)}
                    </Text>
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
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.passedQuantity}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.warehouseName || "-"}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <RichTextDisplay html={item.note} emptyFallback="-" />
                  </Table.Cell>
                </Table.Row>
              ))
            )}
          </Table.Body>
        </Table>
      </Table.Wrapper>

      {selectedItem !== null && (
        <div className={styles.itemDetail}>
          <Heading level={5} weight={TEXT_WEIGHTS.semibold}>
            {selectedItem.code} - {selectedItem.name}
          </Heading>
          <Text
            textSize={TABLE_TYPOGRAPHY.cell.size}
            weight={TABLE_TYPOGRAPHY.cell.weight}
          >
            {translateKey(RD_SKETCH.labels.qualify)}
          </Text>
          <RichTextDisplay
            html={getQualify(selectedItem)}
            emptyFallback={translateKey(CK.noData)}
          />
          <Text
            textSize={TABLE_TYPOGRAPHY.cell.size}
            weight={TABLE_TYPOGRAPHY.cell.weight}
          >
            {translateKey(HARD_GRN.labels.note)}
          </Text>
          <RichTextDisplay
            html={selectedItem.note}
            emptyFallback={translateKey(CK.noData)}
          />
        </div>
      )}
    </div>
  );
}
