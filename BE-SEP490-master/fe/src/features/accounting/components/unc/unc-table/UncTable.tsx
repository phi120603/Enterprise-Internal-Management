import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type UncTableUi } from "../../../entities/unc";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type PaginatedTableProps } from "@/types";
import styles from "./UncTable.module.css";
import { UNC_TABLE_COLUMNS } from "./uncTable.columns";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ROUTES } from "@/data/config/routing/routes";

type UncTableProps = PaginatedTableProps<UncTableUi> & {
  onViewDetail?: (id: string) => void;
};

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

const UNC_HEADERS = [
  { key: "code", label: ACC.unc.labels.code },
  { key: "createdAt", label: ACC.unc.labels.createdAt },
  { key: "amount", label: ACC.unc.labels.amount },
  { key: "processedDate", label: ACC.unc.labels.processedDate },
] as const;

export function UncTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  onViewDetail,
  loading = false,
  usePagination = true,
}: UncTableProps) {
  const totalPages = total ? Math.ceil(total / pageSize) : 0;
  const columns = UNC_TABLE_COLUMNS;

  return (
    <div className={styles.tableContainer}>
      <Table.Wrapper scrollX>
        <Table columns={columns}>
          <Table.Header sticky>
            <Table.Row hoverable={false}>
              {UNC_HEADERS.map((header) => (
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
              data.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell>
                    <Table.IndexLinkCell
                      to={ROUTES.accounting.uncDetail.to(item.id)}
                      align={TABLE_CELL_ALIGN.left}
                      textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                      weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                    >
                      {item.uncCode}
                    </Table.IndexLinkCell>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.createdAt}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.amount}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.processedDate}
                    </Text>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Button
                      className={styles.actionButton}
                      onClick={() => onViewDetail?.(item.id)}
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
