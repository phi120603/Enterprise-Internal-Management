import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type VendorTableUi } from "@/entities/vendor";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getVendorStatusTone } from "@/features/system/utils/vendor";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { formatDateISOToVN } from "@/utils/date.util";

type VendorCardListProps = Pick<
  PaginatedTableProps<VendorTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const BOD = LOCALE_KEYS.bod;

export function VendorCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail,
}: VendorCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getVendorStatusTone(item.status);
        return (
          <TableItemCard
            key={item.id}
            title={item.name}
            fields={[
              {
                label: translateKey(BOD.vendor.labels.type),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.type}
                  </Text>
                ),
              },
              {
                label: translateKey(BOD.vendor.labels.status),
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
                label: translateKey(BOD.vendor.labels.createdAt),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {formatDateISOToVN(item.createdAt)}
                  </Text>
                ),
              },
            ]}
            action={
              canViewDetail !== false ? (
                <Button onClick={() => onViewDetail?.(item.id)}>
                  {translateKey(CK.viewDetails)}
                </Button>
              ) : undefined
            }
          />
        );
      }}
    />
  );
}
