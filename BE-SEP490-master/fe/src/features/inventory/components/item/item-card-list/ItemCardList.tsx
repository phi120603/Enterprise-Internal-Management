import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type ItemTableUi } from "@/entities/item";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getItemStatusTone } from "@/features/inventory/utils";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ItemCardListProps = Pick<
  PaginatedTableProps<ItemTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
};

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

export function ItemCardList({
  data,
  loading,
  onViewDetail,
  viewDetailDisabled = false,
}: ItemCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getItemStatusTone(item.itemStatus);
        return (
          <TableItemCard
            key={item.id}
            title={item.name}
            fields={[
              {
                label: translateKey(INV.item.labels.code),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.code}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.skuCode),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.skuCode}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.warehouseName),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.warehouseName}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.quantity),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.quantity}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.sampleQuantity),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.sampleQuantity}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.weightedAverage),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.weightedAverage}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.itemCategory),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.itemCategory}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.itemStatus),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                    tone={statusTone}
                  >
                    {item.itemStatus}
                  </Text>
                ),
              },
              {
                label: translateKey(INV.item.labels.lastUpdated),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.lastUpdatedAt}
                  </Text>
                ),
              },
            ]}
            action={
              <Button
                onClick={() => onViewDetail?.(item.id)}
                disabled={viewDetailDisabled}
              >
                {translateKey(CK.viewDetails)}
              </Button>
            }
          />
        );
      }}
    />
  );
}
