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
import { getPagination } from "@/utils";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type CollectionTableUi } from "@/entities/collection";
import { COLLECTION_TABLE_COLUMNS } from "./collectionTable.columns";
import styles from "./CollectionTable.module.css";

type CollectionTableProps = PaginatedTableProps<CollectionTableUi> & {
  onViewDetail?: (id: string) => void;
  getDetailHref?: (id: string) => { to: string; state?: unknown };
  disableViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

const COLLECTION_HEADERS = [
  { key: "name", label: RD.collection.labels.name, align: undefined },
  { key: "code", label: RD.collection.labels.code, align: undefined },
  { key: "createBy", label: RD.collection.labels.createBy, align: undefined },
  { key: "updateAt", label: RD.collection.labels.updateAt, align: undefined },
] as const;

export function CollectionTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  getDetailHref,
  disableViewDetail = false,
  usePagination = true,
}: CollectionTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);
  const columns = COLLECTION_TABLE_COLUMNS;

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

              {COLLECTION_HEADERS.map((header) => (
                <Table.Head key={header.key} align={header.align}>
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
                const detailLink = getDetailHref?.(item.id);

                return (
                  <Table.Row key={item.id}>
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Table.IndexLinkCell
                        to={detailLink?.to}
                        state={detailLink?.state}
                        disabled={!detailLink}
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
                        {item.code}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.createBy.fullName}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.updateAt}
                      </Text>
                    </Table.Cell>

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
