import { type SoftGrnItemUi } from "@/features/application/entities/soft-grn";
import { ITEM_CATEGORY_UI, type ItemCategoryUi } from "@/entities/item";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getSoftGrnDetailItemTableColumns } from "./softGrnItemTable.columns";

export type SoftGrnItemTableProps = {
  items: SoftGrnItemUi[];
};

const GRN = LOCALE_KEYS.application.softGrn;
const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

function isMaterialCategory(itemCategory: ItemCategoryUi): boolean {
  return (
    itemCategory === ITEM_CATEGORY_UI.material ||
    itemCategory === ITEM_CATEGORY_UI.testMaterial
  );
}

export function SoftGrnItemTable({ items }: SoftGrnItemTableProps) {
  const columns = getSoftGrnDetailItemTableColumns();

  const itemHeaders = [
    { key: "code" as const, label: INV.item.labels.code },
    { key: "name" as const, label: INV.item.labels.name },
    { key: "skuCode" as const, label: INV.item.labels.skuCode },
    { key: "unitPrice" as const, label: GRN.labels.unitPrice },
    { key: "importedQuantity" as const, label: GRN.labels.importedQuantity },
    {
      key: "warehouseName" as const,
      label: INV.item.labels.warehouseName,
    },
    { key: "itemCategory" as const, label: GRN.labels.itemCategory },
    {
      key: "sketchQualify" as const,
      label: GRN.labels.sketchQualify,
    },
  ] as const;

  const itemColCount = itemHeaders.length;

  return (
    <Table.Wrapper scrollX>
      <Table columns={columns} responsiveColumns={false}>
        <Table.Header sticky>
          <Table.Row hoverable={false}>
            {itemHeaders.map((header) =>
              header.key === "importedQuantity" ? (
                <Table.Head key={header.key} align={TABLE_CELL_ALIGN.center}>
                  <Heading
                    level={TABLE_TYPOGRAPHY.header.level}
                    weight={TABLE_TYPOGRAPHY.header.weight}
                  >
                    {translateKey(header.label)}
                  </Heading>
                </Table.Head>
              ) : (
                <Table.Head key={header.key}>
                  <Heading
                    level={TABLE_TYPOGRAPHY.header.level}
                    weight={TABLE_TYPOGRAPHY.header.weight}
                  >
                    {translateKey(header.label)}
                  </Heading>
                </Table.Head>
              ),
            )}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {items.length === 0 ? (
            <TableFallbackRow
              colSpan={itemColCount}
              message={translateKey(CK.noData)}
            />
          ) : (
            items.map((item, index) => (
              <Table.Row key={item.itemId ?? `${item.code}-${index}`}>
                {(() => {
                  const isMaterialItem = isMaterialCategory(item.itemCategory);
                  const selectedFabric = item.fabricCategorySketch ?? null;

                  return (
                    <>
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
                        <Text
                          textSize={TABLE_TYPOGRAPHY.cell.size}
                          weight={TABLE_TYPOGRAPHY.cell.weight}
                        >
                          {item.skuCode}
                        </Text>
                      </Table.Cell>

                      <Table.Cell align={TABLE_CELL_ALIGN.center}>
                        <Text
                          textSize={TABLE_TYPOGRAPHY.cell.size}
                          weight={TABLE_TYPOGRAPHY.cell.weight}
                        >
                          {new Intl.NumberFormat("vi-VN", {
                            style: "currency",
                            currency: "VND",
                          }).format(item.unitPrice ?? 0)}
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

                      <Table.Cell>
                        <Text
                          textSize={TABLE_TYPOGRAPHY.cell.size}
                          weight={TABLE_TYPOGRAPHY.cell.weight}
                        >
                          {item.warehouseName}
                        </Text>
                      </Table.Cell>

                      <Table.Cell>
                        <Text
                          textSize={TABLE_TYPOGRAPHY.cell.size}
                          weight={TABLE_TYPOGRAPHY.cell.weight}
                        >
                          {item.itemCategory}
                        </Text>
                      </Table.Cell>

                      {isMaterialItem && (
                        <>
                          <Table.Cell>
                            <RichTextDisplay
                              html={selectedFabric?.qualify}
                              emptyFallback={translateKey(CK.noData)}
                            />
                          </Table.Cell>
                        </>
                      )}

                      {!isMaterialItem && (
                        <Table.Cell>
                          <RichTextDisplay
                            html={item.sketch?.qualify}
                            emptyFallback={translateKey(CK.noData)}
                          />
                        </Table.Cell>
                      )}
                    </>
                  );
                })()}
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
