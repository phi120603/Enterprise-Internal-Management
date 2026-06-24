import { type PaginatedTableProps } from "@/types";
import { type SoftGrnTableUi } from "@/features/application/entities/soft-grn";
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
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { getPagination, formatDateISOToVN } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./SoftGrnTable.module.css";
import { getApplicationStatusTone } from "@/features/application/utils";
import { ROUTES } from "@/data/config/routing/routes";
import { SOFT_GRN_TABLE_COLUMNS } from "./SoftGrnTable.columns";

type SoftGrnTableProps = PaginatedTableProps<SoftGrnTableUi> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const GRN = LOCALE_KEYS.application.softGrn;
const CK = LOCALE_KEYS.common;
const APP = LOCALE_KEYS.application;

const HEADERS = [
  { key: "stt" as const, label: CK.indexColumn },
  { key: "title" as const, label: GRN.labels.title },
  { key: "record" as const, label: GRN.labels.record },
  { key: "itemCategory" as const, label: GRN.labels.itemCategory },
  { key: "createdAt" as const, label: GRN.labels.createdAt },
  { key: "createdBy" as const, label: GRN.labels.createdBy },
  { key: "status" as const, label: APP.labels.status },
  { key: "approvalStep" as const, label: APP.labels.approvalStep },
] as const;

const COL_COUNT = SOFT_GRN_TABLE_COLUMNS.length;

export function SoftGrnTable({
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
}: SoftGrnTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);

  return (
    <div className={styles.tableContainer}>
      <Table.Wrapper scrollX>
        <Table columns={SOFT_GRN_TABLE_COLUMNS}>
          <Table.Header sticky>
            <Table.Row hoverable={false}>
              {HEADERS.map((header) => (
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
                  colSpan={COL_COUNT}
                  message={translateKey(CK.loading)}
                />
              ) : (
                <TableFallbackRow colSpan={COL_COUNT} message={emptyMessage} />
              )
            ) : (
              data.map((row, index) => (
                <Table.Row key={row.id}>
                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Table.IndexLinkCell
                      to={
                        canViewDetail
                          ? ROUTES.application.softGrnDetail.to(row.id)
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
                      {row.title}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {row.record.title}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {row.record.itemCategory}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {formatDateISOToVN(row.createdAt)}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {row.createdBy.fullName}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                      tone={getApplicationStatusTone(row.status)}
                    >
                      {row.status}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {row.approvalStep ?? "—"}
                    </Text>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Button
                      disabled={!canViewDetail}
                      onClick={() => onViewDetail?.(row.id)}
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
