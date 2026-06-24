import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type ReplacementOrderBaseTableUi } from "../../../entities/replacement-order";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getApplicationStatusTone } from "@/features/application/utils";

type ReplacementOrderCardListProps = Pick<
  PaginatedTableProps<ReplacementOrderBaseTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const QC = LOCALE_KEYS.application.replacementOrder;
const APP = LOCALE_KEYS.application;

export function ReplacementOrderCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail = true,
  emptyMessage = translateKey(CK.noData),
}: ReplacementOrderCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={emptyMessage}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getApplicationStatusTone(item.application.status);
        return (
          <TableItemCard
            key={item.id}
            title={item.title}
            fields={[
              {
                label: translateKey(APP.labels.status),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                    tone={statusTone}
                  >
                    {item.application.status}
                  </Text>
                ),
              },
              {
                label: translateKey(QC.labels.createdBy),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.createdBy.fullName}
                  </Text>
                ),
              },
              {
                label: translateKey(QC.labels.createdAt),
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
                label: translateKey(APP.labels.approvalStep),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.application.approvalStep ?? "—"}
                  </Text>
                ),
              },
            ]}
            action={
              <Button
                disabled={!canViewDetail}
                onClick={() => onViewDetail?.(item.id)}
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
