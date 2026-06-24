import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type InvoiceTableUi } from "../../../entities/invoice";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getInvoiceStatusTone } from "@/features/accounting/utils";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type InvoiceCardListProps = Pick<
  PaginatedTableProps<InvoiceTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
};

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function InvoiceCardList({
  data,
  loading,
  onViewDetail,
}: InvoiceCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getInvoiceStatusTone(item.status);
        return (
          <TableItemCard
            key={item.id}
            title={item.partnerName}
            fields={[
              {
                label: translateKey(ACC.invoice.labels.orderCode),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.orderCode}
                  </Text>
                ),
              },
              {
                label: translateKey(ACC.invoice.labels.amount),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.amount}
                  </Text>
                ),
              },
              {
                label: translateKey(ACC.invoice.labels.status),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                    tone={statusTone}
                  >
                    {item.status}
                  </Text>
                ),
              },
              {
                label: translateKey(ACC.invoice.labels.dueDate),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.dueDate}
                  </Text>
                ),
              },
            ]}
            action={
              <Button onClick={() => onViewDetail?.(item.id)}>
                {translateKey(CK.viewDetails)}
              </Button>
            }
          />
        );
      }}
    />
  );
}
