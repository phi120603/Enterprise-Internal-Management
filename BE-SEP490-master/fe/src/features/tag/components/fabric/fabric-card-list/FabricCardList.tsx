import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type FabricTableUi } from "../../../entities/fabric";

type FabricCardListProps = Pick<
  PaginatedTableProps<FabricTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const TAG = LOCALE_KEYS.tag;

export function FabricCardList({
  data,
  loading,
  onViewDetail,
  disableViewDetail = false,
}: FabricCardListProps) {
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
              label: translateKey(TAG.fabric.labels.code),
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
              label: translateKey(TAG.fabric.labels.material),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.material}
                </Text>
              ),
            },
          ]}
          action={
            <Button
              onClick={() => onViewDetail?.(item.id)}
              disabled={disableViewDetail}
            >
              {translateKey(CK.detailButton)}
            </Button>
          }
        />
      )}
    />
  );
}
