import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type VendorRecordDomain } from "@/entities/vendor";
import { APPLICATION_STATUS_DOMAIN_TO_UI } from "@/features/application/entities/application";
import { RECORD_TYPE_DOMAIN_TO_UI } from "@/features/application/entities/record";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { assertMapped, formatDateISOToVN } from "@/utils";
import { VENDOR_RECORD_TABLE_COLUMNS } from "./vendorRecordTable.columns";
import { ROUTES } from "@/data/config/routing/routes";

const BOD = LOCALE_KEYS.bod;
const CK = LOCALE_KEYS.common;

type VendorRecordTableProps = {
  data: VendorRecordDomain[];
  onViewDetail?: (id: string) => void;
};

const HEADERS: {
  key: string;
  labelKey: (typeof LOCALE_KEYS.bod.vendor.labels)[keyof typeof LOCALE_KEYS.bod.vendor.labels];
}[] = [
  { key: "recordTitle", labelKey: BOD.vendor.labels.recordTitle },
  { key: "recordType", labelKey: BOD.vendor.labels.recordType },
  {
    key: "recordApplicationStatus",
    labelKey: BOD.vendor.labels.recordApplicationStatus,
  },
  { key: "recordCreatedAt", labelKey: BOD.vendor.labels.recordCreatedAt },
];

export function VendorRecordTable({
  data,
  onViewDetail,
}: VendorRecordTableProps) {
  const columns = VENDOR_RECORD_TABLE_COLUMNS;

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
              <Table.Head key={header.key}>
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
            data.map((record, index) => (
              <Table.Row key={`${record.recordId}-${index}`}>
                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  <Table.IndexLinkCell
                    to={ROUTES.application.recordDetail.to(record.recordId)}
                    onClick={(event) => {
                      if (!onViewDetail) {
                        return;
                      }

                      event.preventDefault();
                      onViewDetail(record.recordId);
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
                    {record.recordTitle}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {assertMapped(
                      RECORD_TYPE_DOMAIN_TO_UI[record.type],
                      `Unknown record type: ${record.type}`,
                    )}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {assertMapped(
                      APPLICATION_STATUS_DOMAIN_TO_UI[record.applicationStatus],
                      `Unknown application status: ${record.applicationStatus}`,
                    )}
                  </Text>
                </Table.Cell>

                <Table.Cell>
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatDateISOToVN(record.createdAt)}
                  </Text>
                </Table.Cell>

                <Table.Cell align={TABLE_CELL_ALIGN.center}>
                  {onViewDetail && (
                    <Button onClick={() => onViewDetail(record.recordId)}>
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
