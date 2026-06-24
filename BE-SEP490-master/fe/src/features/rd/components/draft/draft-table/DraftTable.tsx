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
import { type DraftTableUi } from "@/entities/draft";
import { getDraftStatusTone } from "@/features/rd/utils";
import { getPagination } from "@/utils";
import styles from "./DraftTable.module.css";
import { DRAFT_TABLE_COLUMNS } from "./draftTable.columns";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ROUTES } from "@/data/config/routing/routes";

type DraftTableProps = PaginatedTableProps<DraftTableUi> & {
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

const DRAFT_HEADERS = [
  { key: "name", label: RD.draft.labels.name },
  { key: "version", label: RD.draft.labels.version },
  { key: "status", label: RD.draft.labels.status },
  { key: "createBy", label: RD.draft.labels.createBy },
  { key: "updateAt", label: RD.draft.labels.updateAt },
] as const;

export function DraftTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  disableViewDetail = false,
  usePagination = true,
}: DraftTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);
  const columns = DRAFT_TABLE_COLUMNS;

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

              {DRAFT_HEADERS.map((header) => (
                <Table.Head key={header.key}>
                  <Heading
                    level={TABLE_TYPOGRAPHY.header.level}
                    weight={TABLE_TYPOGRAPHY.header.weight}
                  >
                    {translateKey(header.label)}
                  </Heading>
                </Table.Head>
              ))}

              {/* <Table.Head>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  BST
                </Heading>
              </Table.Head>

              <Table.Head>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  Plan
                </Heading>
              </Table.Head> */}

              {/* <Table.Head>
                <Heading
                  level={TABLE_TYPOGRAPHY.header.level}
                  weight={TABLE_TYPOGRAPHY.header.weight}
                >
                  Created date
                </Heading>
              </Table.Head> */}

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
                const statusTone = getDraftStatusTone(item.status);

                return (
                  <Table.Row key={item.id}>
                    {/* STT */}
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Table.IndexLinkCell
                        to={ROUTES.rd.draftDetail.to(item.id)}
                        onClick={(event) => {
                          if (disableViewDetail) {
                            event.preventDefault();
                            return;
                          }

                          if (!onViewDetail) {
                            return;
                          }

                          event.preventDefault();
                          onViewDetail(item.id);
                        }}
                      >
                        {startIndex + index + 1}
                      </Table.IndexLinkCell>
                    </Table.Cell>

                    {/* Name */}
                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                        weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                      >
                        {item.name}
                      </Text>
                    </Table.Cell>

                    {/* Version */}
                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.version}
                      </Text>
                    </Table.Cell>

                    {/* Collection */}
                    {/* <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.collection}
                      </Text>
                    </Table.Cell> */}

                    {/* Production Plan */}
                    {/* <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.productionPlan}
                      </Text>
                    </Table.Cell> */}

                    {/* Status */}
                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                        tone={statusTone}
                      >
                        {item.status}
                      </Text>
                    </Table.Cell>

                    {/* Created by */}
                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.createBy.fullName}
                      </Text>
                    </Table.Cell>

                    {/* Updated at */}
                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.updateAt}
                      </Text>
                    </Table.Cell>

                    {/* Action */}
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Button
                        onClick={() => onViewDetail?.(item.id)}
                        disabled={disableViewDetail}
                      >
                        {translateKey(CK.detailButton)}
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
