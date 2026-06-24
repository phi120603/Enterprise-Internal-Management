import { type PaginatedTableProps } from "@/types";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type VendorTableUi } from "@/entities/vendor";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { getVendorStatusTone } from "@/features/system/utils/vendor";
import { getPagination } from "@/utils";
import { formatDateISOToVN } from "@/utils/date.util";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { VENDOR_TABLE_COLUMNS } from "./vendorTable.columns";
import styles from "./VendorTable.module.css";
import { ROUTES } from "@/data/config/routing/routes";

type VendorTableProps = PaginatedTableProps<VendorTableUi> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const BOD = LOCALE_KEYS.bod;

const VENDOR_HEADERS = [
  { key: "name", label: BOD.vendor.labels.name },
  { key: "type", label: BOD.vendor.labels.type },
  { key: "createdAt", label: BOD.vendor.labels.createdAt },
  { key: "status", label: BOD.vendor.labels.status },
] as const;

export function VendorTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  canViewDetail,
  usePagination = true,
}: VendorTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);

  const columns = VENDOR_TABLE_COLUMNS;

  return (
    <div className={styles.tableContainer}>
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

              {VENDOR_HEADERS.map((header) => (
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
            {data.length === 0 ? (
              loading ? (
                <TableFallbackRow
                  colSpan={columns.length}
                  message={translateKey(CK.loading)}
                />
              ) : (
                <TableFallbackRow
                  colSpan={columns.length}
                  message={translateKey(CK.noData)}
                />
              )
            ) : (
              data.map((item, index) => {
                const statusTone = getVendorStatusTone(item.status);

                return (
                  <Table.Row key={item.id}>
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Table.IndexLinkCell
                        to={
                          canViewDetail !== false
                            ? ROUTES.system.vendorDetail.to(item.id)
                            : undefined
                        }
                        disabled={canViewDetail === false}
                      >
                        {startIndex + index + 1}
                      </Table.IndexLinkCell>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                        weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                      >
                        {item.name}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.type}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {formatDateISOToVN(item.createdAt)}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                        tone={statusTone}
                      >
                        {item.status}
                      </Text>
                    </Table.Cell>

                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      {canViewDetail !== false && (
                        <Button onClick={() => onViewDetail?.(item.id)}>
                          {translateKey(CK.viewDetails)}
                        </Button>
                      )}
                    </Table.Cell>
                  </Table.Row>
                );
              })
            )}
          </Table.Body>
        </Table>
      </Table.Wrapper>

      {usePagination && total !== undefined && (
        <div className={styles.paginationSection}>
          <PaginationInfo page={page} pageSize={pageSize} totalItems={total} />

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            className={styles.pagination}
          />
        </div>
      )}
    </div>
  );
}
