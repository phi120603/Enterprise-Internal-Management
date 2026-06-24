import { Button } from "@/components/composite/button";
import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Pagination } from "@/components/composite/pagination/Pagination";
import { PaginationInfo } from "@/components/composite/pagination/PaginationInfo";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type PaginatedTableProps } from "@/types";
import { getPagination } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type FabricTableUi } from "../../../entities/fabric";
import { FABRIC_TABLE_COLUMNS } from "./fabricTable.columns";
import styles from "./FabricTable.module.css";
import { ROUTES } from "@/data/config/routing/routes";

type FabricTableProps = PaginatedTableProps<FabricTableUi> & {
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

const FABRIC_HEADERS = [
  { key: "name", label: TAG.fabric.labels.name },
  { key: "code", label: TAG.fabric.labels.code },
  { key: "material", label: TAG.fabric.labels.material },
] as const;

export function FabricTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  disableViewDetail = false,
  usePagination = true,
}: FabricTableProps) {
  const { startIndex, totalPages } = getPagination(page, pageSize, total);
  const columns = FABRIC_TABLE_COLUMNS;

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

              {FABRIC_HEADERS.map((header) => (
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
              data.map((item, index) => (
                <Table.Row key={item.id}>
                  <Table.Cell align={TABLE_CELL_ALIGN.center}>
                    <Table.IndexLinkCell
                      to={ROUTES.fabricCategory.fabricDetail.to(item.id)}
                      disabled={disableViewDetail}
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
                      {item.material}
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
