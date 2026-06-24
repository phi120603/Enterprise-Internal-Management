import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type RecordTableUi } from "../../../entities/record";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getApplicationStatusTone } from "@/features/application/utils";

type RecordCardListProps = Pick<
  PaginatedTableProps<RecordTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const RECORD = LOCALE_KEYS.application.record;
const APP = LOCALE_KEYS.application;

export function RecordCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail = true,
  emptyMessage = translateKey(CK.noData),
}: RecordCardListProps) {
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
                label: translateKey(RECORD.labels.createdAt),
                value: item.applicationCreatedAt,
              },
              {
                label: translateKey(RECORD.labels.createdBy),
                value: item.creatorName,
              },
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
                label: translateKey(RECORD.labels.type),
                value: item.type,
              },
              {
                label: translateKey(RECORD.labels.itemCategory),
                value: item.itemCategory,
              },
              {
                label: translateKey(RECORD.labels.vendor),
                value: item.vendor.name,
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
