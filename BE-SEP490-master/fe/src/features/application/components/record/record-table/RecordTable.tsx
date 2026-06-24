import { Button } from "@/components/composite/button";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type PaginatedTableProps } from "@/types";
import { getPagination } from "@/utils";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { type RecordTableUi } from "../../../entities/record";
import { RECORD_TABLE_COLUMNS } from "./recordTable.columns";
import styles from "./RecordTable.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getApplicationStatusTone } from "@/features/application/utils";
import { ROUTES } from "@/data/config/routing/routes";

type RecordTableProps = PaginatedTableProps<RecordTableUi> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const RECORD = LOCALE_KEYS.application.record;

const APP = LOCALE_KEYS.application;

const RECORD_HEADERS = [
  { key: "title", label: APP.labels.title },
  { key: "type", label: RECORD.labels.type },
  { key: "creatorName", label: RECORD.labels.createdBy },
  { key: "applicationCreatedAt", label: RECORD.labels.createdAt },
  { key: "itemCategory", label: RECORD.labels.itemCategory },
  { key: "vendorName", label: RECORD.labels.vendor },
  { key: "status", label: APP.labels.status },
  { key: "approvalStep", label: APP.labels.approvalStep },
] as const;

export function RecordTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  canViewDetail = true,
  usePagination = true,
  emptyMessage = translateKey(CK.noData),
}: RecordTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);
  const columns = RECORD_TABLE_COLUMNS;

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

              {RECORD_HEADERS.map((header) => (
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
                  message={emptyMessage}
                />
              )
            ) : (
              data.map((item, index) => (
                <Table.Row key={item.id}>
                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Table.IndexLinkCell
                      to={
                        canViewDetail
                          ? ROUTES.application.recordDetail.to(item.id)
                          : undefined
                      }
                      disabled={!canViewDetail}
                    >
                      {startIndex + index + 1}
                    </Table.IndexLinkCell>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.title}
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
                      textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                      weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                    >
                      {item.creatorName}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.applicationCreatedAt}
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

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.vendor.name}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                      tone={getApplicationStatusTone(item.application.status)}
                    >
                      {item.application.status}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.application.approvalStep ?? "—"}
                    </Text>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    {onViewDetail && (
                      <Button
                        disabled={!canViewDetail}
                        onClick={() => onViewDetail?.(item.id)}
                      >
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

      {usePagination && (
        <div className={styles.paginationContainer}>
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
