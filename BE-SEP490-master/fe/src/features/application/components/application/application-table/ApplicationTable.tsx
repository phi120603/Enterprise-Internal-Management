import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import {
  type ApplicationType,
  type ApplicationUi,
} from "../../../entities/application";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import {
  getApplicationStatusTone,
  getApplicationDetailPath,
} from "@/features/application/utils";
import styles from "./ApplicationTable.module.css";
import { APPLICATION_TABLE_COLUMNS } from "./applicationTable.columns";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ApplicationTableProps = PaginatedTableProps<ApplicationUi> & {
  onViewDetail?: (id: string, typeKey: ApplicationType) => void;
  canViewDetail?: (item: ApplicationUi) => boolean;
  navigationFrom?: string;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const APP = LOCALE_KEYS.application;

const APPLICATION_HEADERS = [
  { key: "title", label: APP.labels.title },
  { key: "creator", label: APP.labels.creator },
  { key: "type", label: APP.labels.type },
  { key: "status", label: APP.labels.status },
  { key: "createdAt", label: APP.labels.createdAt },
  { key: "approvalStep", label: APP.labels.approvalStep },
] as const;

export function ApplicationTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  canViewDetail,
  usePagination = true,
  navigationFrom = "applications",
  emptyMessage = translateKey(CK.noData),
}: ApplicationTableProps) {
  const startIndex = (page - 1) * pageSize;
  const totalPages = total ? Math.ceil(total / pageSize) : 0;
  const columns = APPLICATION_TABLE_COLUMNS;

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

              {APPLICATION_HEADERS.map((header) => (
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
              data.map((item, index) => {
                const statusTone = getApplicationStatusTone(item.status);
                const canOpenDetail = canViewDetail?.(item) ?? true;

                return (
                  <Table.Row key={item.id}>
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Table.IndexLinkCell
                        to={
                          canOpenDetail
                            ? getApplicationDetailPath(item.typeKey, item.id)
                            : undefined
                        }
                        state={{ from: navigationFrom }}
                        disabled={!canOpenDetail}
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
                        textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                        weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                      >
                        {item.createdBy.fullName}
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
                        tone={statusTone}
                      >
                        {item.status}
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
                      >
                        {item.approvalStep ?? "—"}
                      </Text>
                    </Table.Cell>

                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Button
                        className={styles.actionButton}
                        disabled={!canOpenDetail}
                        onClick={() => onViewDetail?.(item.id, item.typeKey)}
                      >
                        {translateKey(CK.viewDetails)}
                      </Button>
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
