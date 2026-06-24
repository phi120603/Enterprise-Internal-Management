import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type OutboundNoteItemRow } from "../outbound-note-item-detail.types";
import {
  ITEM_HEADERS,
  TABLE_COLUMNS,
} from "./outboundNoteItemDetailTable.columns";

const OBN = LOCALE_KEYS.application.outboundNote;

type OutboundNoteItemDetailTableProps = {
  data: OutboundNoteItemRow[];
};

export function OutboundNoteItemDetailTable({
  data,
}: OutboundNoteItemDetailTableProps) {
  return (
    <Table.Wrapper scrollX>
      <Table columns={TABLE_COLUMNS} responsiveColumns={false}>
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
          {data.length === 0 ? (
            <TableFallbackRow
              colSpan={ITEM_HEADERS.length}
              message={translateKey(OBN.errors.invalidItems)}
            />
          ) : (
            data.map((item) => (
              <Table.Row key={item.id}>
                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                    weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                  >
                    {item.code ?? "-"}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.name ?? "-"}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.skuCode ?? "-"}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.warehouseName ?? "-"}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.oldQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.exportedQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.remainingQuantity}
                  </Text>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
