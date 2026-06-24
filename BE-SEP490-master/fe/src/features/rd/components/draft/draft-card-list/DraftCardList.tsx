import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type DraftTableUi } from "@/entities/draft";
import { getDraftStatusTone } from "@/features/rd/utils";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type DraftCardListProps = Pick<
  PaginatedTableProps<DraftTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  disableViewDetail?: boolean;
};

const CK = LOCALE_KEYS.common;
const RD = LOCALE_KEYS.rd;

export function DraftCardList({
  data,
  loading,
  onViewDetail,
  disableViewDetail = false,
}: DraftCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getDraftStatusTone(item.status);
        return (
          <TableItemCard
            key={item.id}
            title={item.name}
            fields={[
              {
                label: translateKey(RD.draft.labels.status),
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
                label: translateKey(RD.draft.labels.createBy),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.createBy.fullName}
                  </Text>
                ),
              },
              {
                label: translateKey(RD.draft.labels.updateAt),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.updateAt}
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
        );
      }}
    />
  );
}
