import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type UserTableUi } from "@/entities/user";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import styles from "./UserTable.module.css";
import { USER_TABLE_COLUMNS } from "./userTable.columns";
import { ROUTES } from "@/data/config/routing/routes";
import { getUserStatusTone } from "@/features/system/utils";

type UserTableProps = PaginatedTableProps<UserTableUi> & {
  onViewDetail?: (id: string) => void;
  detailTo?: (id: string) => string;
  detailState?: unknown;
};

const CK = LOCALE_KEYS.common;
const SYSTEM = LOCALE_KEYS.system;

const USER_HEADERS = [
  { key: "name", label: SYSTEM.user.labels.name },
  { key: "department", label: SYSTEM.user.labels.department },
  { key: "role", label: SYSTEM.user.labels.role },
  { key: "status", label: SYSTEM.user.labels.status },
] as const;

export function UserTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  loading = false,
  onViewDetail,
  detailTo,
  detailState,
  usePagination = true,
}: UserTableProps) {
  const startIndex = (page - 1) * pageSize;
  const totalPages = total ? Math.ceil(total / pageSize) : 0;

  const columns = USER_TABLE_COLUMNS;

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

              {USER_HEADERS.map((header) => (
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
                const primaryRole = item.departmentRoles[0];
                const departmentName = primaryRole?.departmentName ?? "-";
                const roleName = primaryRole?.roleName ?? "-";
                const statusTone = getUserStatusTone(item.status);

                return (
                  <Table.Row key={item.id}>
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Table.IndexLinkCell
                        to={
                          detailTo?.(item.id) ??
                          ROUTES.system.employeeDetail.to(item.id)
                        }
                        state={detailState}
                      >
                        {startIndex + index + 1}
                      </Table.IndexLinkCell>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.name}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {departmentName}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {roleName}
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
                      <Button
                        className={styles.actionButton}
                        onClick={() => onViewDetail?.(item.id)}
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
