import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type SoftGrnTableUi } from "@/features/application/entities/soft-grn";
import { type PaginatedTableProps } from "@/types";
import { formatDateISOToVN } from "@/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getApplicationStatusTone } from "@/features/application/utils";

type SoftGrnCardListProps = Pick<
  PaginatedTableProps<SoftGrnTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const GRN = LOCALE_KEYS.application.softGrn;
const APP = LOCALE_KEYS.application;

export function SoftGrnCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail = true,
  emptyMessage = translateKey(CK.noData),
}: SoftGrnCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={emptyMessage}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getApplicationStatusTone(item.status);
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
                    {item.status}
                  </Text>
                ),
              },
              {
                label: translateKey(GRN.labels.record),
                value: item.record.title,
              },
              {
                label: translateKey(GRN.labels.itemCategory),
                value: item.record.itemCategory,
              },
              {
                label: translateKey(GRN.labels.createdAt),
                value: formatDateISOToVN(item.createdAt),
              },
              {
                label: translateKey(GRN.labels.createdBy),
                value: item.createdBy.fullName,
              },
              {
                label: translateKey(APP.labels.approvalStep),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.approvalStep ?? "—"}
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
