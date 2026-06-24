import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { type WarehouseTableUi } from "@/entities/warehouse";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type WarehouseCardListProps = Pick<
  PaginatedTableProps<WarehouseTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
};

const CK = LOCALE_KEYS.common;
const INV = LOCALE_KEYS.inventory;

export function WarehouseCardList({
  data,
  loading,
  onViewDetail,
  viewDetailDisabled = false,
}: WarehouseCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => (
        <TableItemCard
          key={item.id}
          title={item.name}
          fields={[
            {
              label: translateKey(INV.warehouse.labels.createdAt),
              value: item.createdAt,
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
      )}
    />
  );
}
