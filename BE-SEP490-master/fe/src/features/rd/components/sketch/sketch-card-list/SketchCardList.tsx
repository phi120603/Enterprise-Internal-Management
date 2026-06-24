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
import { type SketchTableUi } from "@/entities/sketch";

type SketchCardListProps = Pick<
  PaginatedTableProps<SketchTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function SketchCardList({
  data,
  loading,
  onViewDetail,
  disableViewDetail = false,
}: SketchCardListProps) {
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
              label: translateKey(RD.sketch.labels.type),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.type}
                </Text>
              ),
            },
          ]}
          action={
            <Button onClick={() => onViewDetail?.(item.id)} disabled={disableViewDetail}>
              {translateKey(CK.viewDetails)}
            </Button>
          }
        />
      )}
    />
  );
}
