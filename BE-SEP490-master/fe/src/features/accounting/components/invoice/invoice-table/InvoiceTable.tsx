import {
  Table,
  TABLE_CELL_ALIGN,
  TableFallbackRow,
} from "@/components/composite/table";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { Heading } from "@/components/typography/heading";
import { type InvoiceTableUi } from "../../../entities/invoice";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE } from "@/data/constants/pagination";
import { getInvoiceStatusTone } from "@/features/accounting/utils";
import { Pagination, PaginationInfo } from "@/components/composite/pagination";
import { type PaginatedTableProps } from "@/types";
import { INVOICE_TABLE_COLUMNS } from "./invoiceTable.columns";
import styles from "./InvoiceTable.module.css";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { ROUTES } from "@/data/config/routing/routes";

type InvoiceTableProps = PaginatedTableProps<InvoiceTableUi> & {
  onViewDetail?: (id: string) => void;
};

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

const INVOICE_HEADERS = [
  { key: "partner", label: ACC.invoice.labels.partner },
  { key: "orderCode", label: ACC.invoice.labels.orderCode },
  { key: "amount", label: ACC.invoice.labels.amount },
  { key: "status", label: ACC.invoice.labels.status },
  { key: "dueDate", label: ACC.invoice.labels.dueDate },
] as const;

export function InvoiceTable({
  data,
  total,
  page = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
  onPageChange,
  onViewDetail,
  loading = false,
  usePagination = true,
}: InvoiceTableProps) {
  const startIndex = (page - 1) * pageSize;
  const totalPages = total ? Math.ceil(total / pageSize) : 0;
  const columns = INVOICE_TABLE_COLUMNS;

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

              {INVOICE_HEADERS.map((header) => (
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
                const statusTone = getInvoiceStatusTone(item.status);

                return (
                  <Table.Row key={item.id}>
                    <Table.Cell align={TABLE_CELL_ALIGN.center}>
                      <Table.IndexLinkCell
                        to={ROUTES.accounting.invoiceDetail.to(item.id)}
                      >
                        {startIndex + index + 1}
                      </Table.IndexLinkCell>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cellStrong.size}
                        weight={TABLE_TYPOGRAPHY.cellStrong.weight}
                      >
                        {item.partnerName}
                      </Text>
                    </Table.Cell>

                    <Table.Cell>
                      <Text
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.orderCode}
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
                        {item.dueDate}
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
