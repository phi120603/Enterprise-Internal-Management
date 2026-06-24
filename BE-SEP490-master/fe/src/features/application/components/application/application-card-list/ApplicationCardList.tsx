import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import {
  type ApplicationType,
  type ApplicationUi,
} from "../../../entities/application";
import { type PaginatedTableProps } from "@/types";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { getApplicationStatusTone } from "@/features/application/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

type ApplicationCardListProps = Pick<
  PaginatedTableProps<ApplicationUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string, typeKey: ApplicationType) => void;
  canViewDetail?: (item: ApplicationUi) => boolean;
  emptyMessage?: string;
};

const CK = LOCALE_KEYS.common;
const APP = LOCALE_KEYS.application;

export function ApplicationCardList({
  data,
  loading,
  onViewDetail,
  canViewDetail,
  emptyMessage = translateKey(CK.noData),
}: ApplicationCardListProps) {
  return (
    <TableCardList
      data={data}
      loading={loading}
      emptyMessage={emptyMessage}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => {
        const statusTone = getApplicationStatusTone(item.status);
        const canOpenDetail = canViewDetail?.(item) ?? true;
        return (
          <TableItemCard
            key={item.id}
            title={item.createdBy.fullName}
            fields={[
              {
                label: translateKey(APP.labels.title),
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
                label: translateKey(APP.labels.type),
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
                label: translateKey(APP.labels.createdAt),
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
                    {item.approvalStep ?? "—"}
                  </Text>
                ),
              },
            ]}
            action={
              <Button
                disabled={!canOpenDetail}
                onClick={() => onViewDetail?.(item.id, item.typeKey)}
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
