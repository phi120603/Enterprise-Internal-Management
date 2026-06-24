import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type OutboundNoteBaseTableUi } from "../../../entities/outbound-note";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import styles from "./OutboundNoteTable.module.css";
import { OUTBOUND_NOTE_TABLE_COLUMNS } from "./outboundNoteTable.columns";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getApplicationStatusTone } from "@/features/application/utils";
import { ROUTES } from "@/data/config/routing/routes";

type OutboundNoteTableProps = PaginatedTableProps<OutboundNoteBaseTableUi> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const OBN = LOCALE_KEYS.application.outboundNote;
const APP = LOCALE_KEYS.application;

const OUTBOUND_NOTE_HEADERS = [
  { key: "title", label: OBN.labels.title },
  { key: "itemCategory", label: OBN.labels.itemCategory },
  { key: "createdBy", label: OBN.labels.createdBy },
  { key: "createdAt", label: OBN.labels.createdAt },
  { key: "status", label: APP.labels.status },
  { key: "approvalStep", label: APP.labels.approvalStep },
] as const;

export function OutboundNoteTable({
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
}: OutboundNoteTableProps) {
  const startIndex = (page - 1) * pageSize;
  const totalPages = total ? Math.ceil(total / pageSize) : 0;
  const columns = OUTBOUND_NOTE_TABLE_COLUMNS;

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

              {OUTBOUND_NOTE_HEADERS.map((header) => (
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
                          ? ROUTES.application.outboundNoteDetail.to(item.id)
                          : undefined
                      }
                      disabled={!canViewDetail}
                    >
                      {startIndex + index + 1}
                    </Table.IndexLinkCell>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                      weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                    >
                      {item.title}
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
                      {item.createdBy.fullName}
                    </Text>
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
                      tone={getApplicationStatusTone(item.status)}
                    >
                      {item.status}
                    </Text>
                  </Table.Cell>

                  <Table.Cell>
                    <Text
                      textSize={TABLE_TYPOGRAPHY.cell.size}
                      weight={TABLE_TYPOGRAPHY.cell.weight}
                    >
                      {item.approvalStep ?? "—"}
                    </Text>
                  </Table.Cell>

                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Button
                      className={styles.actionButton}
                      disabled={!canViewDetail}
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
