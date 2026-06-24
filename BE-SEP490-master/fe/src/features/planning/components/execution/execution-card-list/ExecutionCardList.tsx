import {
  TableCardList,
  TableItemCard,
} from "@/components/composite/table-card-list";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { TABLE_TYPOGRAPHY } from "@/data/constants/ui/layout";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type TableProps } from "@/types";
import { type ExecutionUi } from "../../../entities/execution";
import {
  getExecutionDueDateTone,
  getExecutionStartDateTone,
} from "../../../utils";

type ExecutionCardListWithActionsProps = TableProps<ExecutionUi>;

const CK = LOCALE_KEYS.common;
const EXECUTION = LOCALE_KEYS.planning.execution;

export function ExecutionCardList({ data }: ExecutionCardListWithActionsProps) {
  return (
    <TableCardList
      data={data}
      emptyMessage={translateKey(CK.noData)}
      loadingMessage={translateKey(CK.loading)}
      renderCard={(item) => (
        <TableItemCard
          key={item.id}
          title={item.name}
          fields={[
            {
              label: translateKey(EXECUTION.labels.createdTime),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.createdTime}
                </Text>
              ),
            },
            ...(item.progressValue != null
              ? [
                  {
                    label: translateKey(EXECUTION.labels.progress),
                    value: (
                      <Text
                        tone={
                          item.progressValue === 100
                            ? TEXT_TONES.success
                            : TEXT_TONES.warning
                        }
                        textSize={TABLE_TYPOGRAPHY.cell.size}
                        weight={TABLE_TYPOGRAPHY.cell.weight}
                      >
                        {item.progress}
                      </Text>
                    ),
                  },
                ]
              : []),
            {
              label: translateKey(EXECUTION.labels.startDate),
              value: (
                <Text
                  tone={getExecutionStartDateTone(
                    item.startDate,
                    item.progressValue,
                  )}
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.startDate}
                </Text>
              ),
            },
            {
              label: translateKey(EXECUTION.labels.dueDate),
              value: (
                <Text
                  tone={getExecutionDueDateTone(
                    item.dueDate,
                    item.progressValue,
                  )}
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.dueDate}
                </Text>
              ),
            },
            {
              label: translateKey(EXECUTION.labels.assignee),
              value: (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  {item.assignee}
                </Text>
              ),
            },
            {
              label: translateKey(EXECUTION.labels.note),
              value: item.note ? (
                <RichTextDisplay html={item.note} />
              ) : (
                <Text
                  textSize={TABLE_TYPOGRAPHY.cell.size}
                  weight={TABLE_TYPOGRAPHY.cell.weight}
                >
                  —
                </Text>
              ),
            },
          ]}
        />
      )}
    />
  );
}
