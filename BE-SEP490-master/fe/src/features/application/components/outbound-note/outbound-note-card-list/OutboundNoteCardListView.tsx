import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type OutboundNoteBaseTableUi } from "../../../entities/outbound-note";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { getApplicationStatusTone } from "@/features/application/utils";

type OutboundNoteCardListProps = Pick<
  PaginatedTableProps<OutboundNoteBaseTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const OBN = LOCALE_KEYS.application.outboundNote;
const APP = LOCALE_KEYS.application;

export function OutboundNoteCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail = true,
  emptyMessage = translateKey(CK.noData),
}: OutboundNoteCardListProps) {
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
                label: translateKey(OBN.labels.itemCategory),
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
                label: translateKey(OBN.labels.createdBy),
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
                label: translateKey(OBN.labels.createdAt),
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
