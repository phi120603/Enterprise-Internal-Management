import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Button } from "@/components/composite/button";
import { Text } from "@/components/typography/text";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { type PlanTableUi } from "../../../entities/plan";
import { type PaginatedTableProps } from "@/types";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  getPlanDueDateTone,
  getPlanStartDateTone,
  getPlanStatusTone,
} from "@/features/planning/utils";

type PlanCardListProps = Pick<
  PaginatedTableProps<PlanTableUi>,
  "data" | "loading"
> & {
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
};

const CK = LOCALE_KEYS.common;
const PLAN = LOCALE_KEYS.planning.plan;

export function PlanCardList({
  data,
  loading,
  onViewDetail,
  viewDetailDisabled = false,
}: PlanCardListProps) {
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
              label: translateKey(PLAN.labels.createdTime),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.createdTime}
                </Text>
              ),
            },
            {
              label: translateKey(PLAN.labels.status),
              value: (
                <Text
                  tone={getPlanStatusTone(item.status)}
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.status}
                </Text>
              ),
            },
            {
              label: translateKey(PLAN.labels.type),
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
              label: translateKey(PLAN.labels.startDate),
              value: (
                <Text
                  tone={getPlanStartDateTone(item.startDate, item.status)}
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.startDate}
                </Text>
              ),
            },
            {
              label: translateKey(PLAN.labels.dueDate),
              value: (
                <Text
                  tone={getPlanDueDateTone(item.dueDate, item.status)}
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.dueDate}
                </Text>
              ),
            },
            {
              label: translateKey(PLAN.labels.target),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.target}
                </Text>
              ),
            },
            {
              label: translateKey(PLAN.labels.username),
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
              label: translateKey(PLAN.labels.progress),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.progress}
                </Text>
              ),
            },
          ]}
          action={
            <Button
              onClick={() => onViewDetail?.(item.id)}
              disabled={viewDetailDisabled}
            >
              {translateKey(CK.viewDetails)}
            </Button>
          }
        />
      )}
    />
  );
}
