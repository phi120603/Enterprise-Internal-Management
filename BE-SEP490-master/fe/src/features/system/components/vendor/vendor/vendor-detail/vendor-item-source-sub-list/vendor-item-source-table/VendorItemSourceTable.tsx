import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type VendorItemSourceDomain } from "@/entities/vendor";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatDateISOToVN, formatVnd } from "@/utils";
import { VENDOR_ITEM_SOURCE_TABLE_COLUMNS } from "./vendorItemSourceTable.columns";
import { ROUTES } from "@/data/config/routing/routes";

const BOD = LOCALE_KEYS.bod;
const CK = LOCALE_KEYS.common;

type VendorItemSourceTableProps = {
  data: VendorItemSourceDomain[];
  onViewDetail?: (id: string) => void;
};

const HEADERS: {
  key: string;
  labelKey: (typeof LOCALE_KEYS.bod.vendor.labels)[keyof typeof LOCALE_KEYS.bod.vendor.labels];
  align?: React.ComponentProps<typeof Table.Head>["align"];
}[] = [
  { key: "itemCode", labelKey: BOD.vendor.labels.itemCode },
  { key: "itemName", labelKey: BOD.vendor.labels.itemName },
  { key: "itemSkuCode", labelKey: BOD.vendor.labels.itemSkuCode },
  {
    key: "price",
    labelKey: BOD.vendor.labels.price,
    align: TABLE_CELL_ALIGN.right,
  },
  {
    key: "importedQuantity",
    labelKey: BOD.vendor.labels.importedQuantity,
    align: TABLE_CELL_ALIGN.right,
  },
  { key: "deliveryDate", labelKey: BOD.vendor.labels.deliveryDate },
];

export function VendorItemSourceTable({
  data,
  onViewDetail,
}: VendorItemSourceTableProps) {
  const columns = VENDOR_ITEM_SOURCE_TABLE_COLUMNS;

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
              <Table.Row key={`${source.itemCode}-${index}`}>
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Table.IndexLinkCell
                    to={ROUTES.inventory.itemDetail.to(source.itemId)}
                    onClick={(event) => {
                      if (!onViewDetail) {
                        return;
                      }

                      event.preventDefault();
                      onViewDetail(source.itemId);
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
                    {source.itemCode}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {source.itemName}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {source.itemSkuCode}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.right}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatVnd(source.price)}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.right}>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {source.importedQuantity}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatDateISOToVN(source.deliveryDate)}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  {onViewDetail && (
                    <Button onClick={() => onViewDetail(source.itemId)}>
                      {translateKey(CK.viewDetails)}
                    </Button>
                  )}
                </Table.Cell>
              </Table.Row>
            ))
          )}
        </Table.Body>
      </Table>
    </Table.Wrapper>
  );
}
