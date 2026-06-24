import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type ItemOutboundDomain } from "@/entities/item";
import { formatDateISOToVN } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ITEM_OUTBOUND_TABLE_COLUMNS } from "./itemOutboundTable.columns";
import { ROUTES } from "@/data/config/routing/routes";

const INV = LOCALE_KEYS.inventory;
const CK = LOCALE_KEYS.common;

type ItemOutboundTableProps = {
  data: ItemOutboundDomain[];
  onViewDetail?: (outboundNoteId: string) => void;
  disableViewDetail?: boolean;
};

const HEADERS: {
  key: string;
  labelKey: (typeof LOCALE_KEYS.inventory.item.labels)[keyof typeof LOCALE_KEYS.inventory.item.labels];
  align?: React.ComponentProps<typeof Table.Head>["align"];
}[] = [
  { key: "outboundNoteTitle", labelKey: INV.item.labels.outboundNoteTitle },
  {
    key: "exportQuantity",
    labelKey: INV.item.labels.exportQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "createdAt",
    labelKey: INV.item.labels.outboundCreatedAt,
    align: TABLE_CELL_ALIGN.center,
  },
];

export function ItemOutboundTable({
  data,
  onViewDetail,
  disableViewDetail = false,
}: ItemOutboundTableProps) {
  const columns = ITEM_OUTBOUND_TABLE_COLUMNS;

  return (
    <Table.Wrapper scrollX>
      <Table columns={columns}>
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
            {HEADERS.map((header) => (
              <Table.Head key={header.key} align={header.align}>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  {translateKey(header.labelKey)}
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
          {data.length === 0 ? (
            <TableFallbackRow
              colSpan={columns.length}
              message={translateKey(CK.noData)}
            />
          ) : (
            data.map((outbound, index) => (
              <Table.Row
                key={`${outbound.outboundNote.outboundNoteId}-${index}`}
              >
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Table.IndexLinkCell
                    to={ROUTES.application.outboundNoteDetail.to(
                      outbound.outboundNote.outboundNoteId,
                    )}
                    onClick={(event) => {
                      if (!onViewDetail) {
                        return;
                      }

                      event.preventDefault();
                      onViewDetail(outbound.outboundNote.outboundNoteId);
                    }}
                  >
                    {index + 1}
                  </Table.IndexLinkCell>
                </Table.Cell>
                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                    weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                  >
                    {outbound.outboundNote.outboundNoteTitle}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {outbound.exportQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatDateISOToVN(outbound.createdAt)}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Button
                    onClick={() =>
                      onViewDetail?.(outbound.outboundNote.outboundNoteId)
                    }
                    disabled={disableViewDetail}
                  >
                    {translateKey(CK.viewDetails)}
                  </Button>
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
