import { type PaginatedTableProps } from "@/types";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type WarehouseTableUi } from "@/entities/warehouse";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { getPagination } from "@/utils";
import { WAREHOUSE_TABLE_COLUMNS } from "./warehouseTable.columns";
import styles from "./WarehouseTable.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ROUTES } from "@/data/config/routing/routes";

type WarehouseTableProps = PaginatedTableProps<WarehouseTableUi> & {
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
};

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

const WAREHOUSE_HEADERS = [
  { key: "name", label: INV.warehouse.labels.name },
  { key: "createdAt", label: INV.warehouse.labels.createdAt },
] as const;

export function WarehouseTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  viewDetailDisabled = false,
  usePagination = true,
}: WarehouseTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);

  const columns = WAREHOUSE_TABLE_COLUMNS;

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

              {WAREHOUSE_HEADERS.map((header) => (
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
              data.map((row, index) => (
                <Table.Row key={row.id}>
                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Table.IndexLinkCell
                      to={
                        !viewDetailDisabled
                          ? ROUTES.inventory.warehouseDetail.to(row.id)
                          : undefined
                      }
                    >
                      {startIndex + index + 1}
                    </Table.IndexLinkCell>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                      weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                    >
                      {row.name}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {row.createdAt}
                    </Text>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Button
                      onClick={() => onViewDetail?.(row.id)}
                      disabled={viewDetailDisabled}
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

      {usePagination && (
        <div className={styles.paginationRow}>
          <PaginationInfo
            page={page}
            pageSize={pageSize}
            totalItems={total ?? 0}
          />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}
