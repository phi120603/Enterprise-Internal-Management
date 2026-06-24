import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type HardGrnBaseTableUi } from "../../../entities/hard-grn";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getApplicationStatusTone } from "@/features/application/utils";

type HardGrnCardListProps = Pick<
  PaginatedTableProps<HardGrnBaseTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const HARD_GRN = LOCALE_KEYS.application.hardGrn;
const APP = LOCALE_KEYS.application;

export function HardGrnCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail = true,
  emptyMessage = translateKey(CK.noData),
}: HardGrnCardListProps) {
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
                label: translateKey(HARD_GRN.labels.createdBy),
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
                label: translateKey(HARD_GRN.labels.createdAt),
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
