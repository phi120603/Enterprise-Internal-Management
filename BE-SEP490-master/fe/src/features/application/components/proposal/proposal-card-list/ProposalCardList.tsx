import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { type ProposalTableUi } from "../../../entities/proposal";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getApplicationStatusTone } from "@/features/application/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ProposalCardListProps = Pick<
  PaginatedTableProps<ProposalTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  canViewDetail?: boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const PRO = LOCALE_KEYS.application.proposal;
const APP = LOCALE_KEYS.application;

export function ProposalCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail = true,
  emptyMessage = translateKey(CK.noData),
}: ProposalCardListProps) {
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
                label: translateKey(PRO.labels.creator),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.fullName}
                  </Text>
                ),
              },
              {
                label: translateKey(PRO.labels.title),
                value: (
                  <Text
                    textSize={TABLE_TYPOGRAPHY.cell.size}
                    weight={TABLE_TYPOGRAPHY.cell.weight}
                  >
                    {item.title}
                  </Text>
                ),
              },
              {
                label: translateKey(PRO.labels.status),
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
                label: translateKey(PRO.labels.createdAt),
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
                onClick={() => onViewDetail?.(item.application.id)}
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
