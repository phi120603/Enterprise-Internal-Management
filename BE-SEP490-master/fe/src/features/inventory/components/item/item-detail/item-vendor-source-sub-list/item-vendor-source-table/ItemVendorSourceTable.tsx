import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type ItemVendorSourceDomain } from "@/entities/item";
import { VENDOR_TYPE_UI } from "@/entities/vendor";
import { formatDateISOToVN, formatVnd } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ITEM_VENDOR_SOURCE_TABLE_COLUMNS } from "./itemVendorSourceTable.columns";
import { ROUTES } from "@/data/config/routing/routes";

const INV = LOCALE_KEYS.inventory;
const CK = LOCALE_KEYS.common;

type ItemVendorSourceTableProps = {
  data: ItemVendorSourceDomain[];
  onViewDetail?: (vendorId: string) => void;
  disableViewDetail?: boolean;
};

const HEADERS: {
  key: string;
  labelKey: (typeof LOCALE_KEYS.inventory.item.labels)[keyof typeof LOCALE_KEYS.inventory.item.labels];
  align?: React.ComponentProps<typeof Table.Head>["align"];
}[] = [
  { key: "vendorName", labelKey: INV.item.labels.vendorName },
  { key: "vendorType", labelKey: INV.item.labels.vendorType },
  {
    key: "price",
    labelKey: INV.item.labels.price,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "importedQuantity",
    labelKey: INV.item.labels.importedQuantity,
    align: TABLE_CELL_ALIGN.center,
  },
  {
    key: "deliveryDate",
    labelKey: INV.item.labels.deliveryDate,
    align: TABLE_CELL_ALIGN.center,
  },
];

export function ItemVendorSourceTable({
  data,
  onViewDetail,
  disableViewDetail = false,
}: ItemVendorSourceTableProps) {
  const columns = ITEM_VENDOR_SOURCE_TABLE_COLUMNS;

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
            data.map((source, index) => (
              <Table.Row key={`${source.vendor.vendorId}-${index}`}>
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Table.IndexLinkCell
                    to={ROUTES.system.vendorDetail.to(source.vendor.vendorId)}
                    onClick={(event) => {
                      if (!onViewDetail) {
                        return;
                      }

                      event.preventDefault();
                      onViewDetail(source.vendor.vendorId);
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
                    {source.vendor.vendorName}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {VENDOR_TYPE_UI[source.vendor.vendorType]}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatVnd(source.price)}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {source.importedQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatDateISOToVN(source.deliveryDate)}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Button
                    onClick={() => onViewDetail?.(source.vendor.vendorId)}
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
