import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type UncTableUi } from "../../../entities/unc";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type UncCardListProps = Pick<
  PaginatedTableProps<UncTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
};

const CK = LOCALE_KEYS.common;
const ACC = LOCALE_KEYS.accounting;

export function UncCardList({ data, loading, onViewDetail }: UncCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => (
        <TableItemCard
          key={item.id}
          title={item.uncCode}
          fields={[
            {
              label: translateKey(ACC.unc.labels.createdAt),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.createdAt}
                </Text>
              ),
            },
            {
              label: translateKey(ACC.unc.labels.amount),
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
              label: translateKey(ACC.unc.labels.processedDate),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.processedDate}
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
      )}
    />
  );
}
