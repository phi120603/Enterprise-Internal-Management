import { useState } from "react";
import { DetailField, DetailGrid } from "@/components/composite/detail";
import { Accordion } from "@/components/composite/accordion";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { Card } from "@/components/ui/card";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { useBreakpoint } from "@/hooks/ui/breakpoint";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type TaskUi } from "../../../../../entities/task";
import { TASK_UI_TYPE } from "../../../../../entities/task/task.ui";
import { ExecutionTableSection } from "../../../../execution";
import {
  ProductivityDetailCard,
  ProductivityUpdateModal,
} from "../../../../productivity";
import styles from "../TaskCardList.module.css";
import { Text, TEXT_TONES } from "@/components/typography/text";
import {
  getTaskDueDateTone,
  getTaskStartDateTone,
  getTaskStatusTone,
} from "@/features/planning/utils";
import { TaskUpdateModal } from "../../task-update-modal";
import { useAuth } from "@/app/providers/AuthProvider";

import { RichTextDisplay } from "@/components/composite/rich-text-display";
import { TaskAssigneeBadges } from "../TaskAssigneeBadges";
import { MetricRow } from "@/features/planning/components/metric-row";

type Props = {
  item: TaskUi;
  index: number;
  phaseId: string;
  phaseName?: string;
  phaseStartDate?: string;
  phaseDueDate?: string;
  canViewTaskDetail?: boolean;
  canUpdateTask?: boolean;
  canUpdateProductivity?: boolean;
  onTaskUpdated?: (taskId: string) => void;
};

const TASK = LOCALE_KEYS.planning.task;
const EXECUTION = LOCALE_KEYS.planning.execution;
const CK = LOCALE_KEYS.common;
const DETAIL_ITEM_ID = "detail";

export function TaskDetailAccordion({
  item,
  index,
  phaseId,
  phaseName,
  phaseStartDate,
  phaseDueDate,
  canViewTaskDetail = true,
  canUpdateTask = true,
  canUpdateProductivity = true,
  onTaskUpdated,
}: Props) {
  const { user } = useAuth();
  const [productivityModalOpen, setProductivityModalOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const isEffort = item.type === TASK_UI_TYPE.effort;
  const isQuantity = item.type === TASK_UI_TYPE.quantity;
  const showIconButton = useBreakpoint("xs");
  const taskProgressValue = Number.parseFloat(item.progress.replace("%", ""));
  const normalizedTaskProgressValue = Number.isFinite(taskProgressValue)
    ? taskProgressValue
    : 0;
  const disableCreateExecution = !item.canCreateExecution;

  return (
    <Card
      tabIndex={-1}
      data-task-id={item.id}
      title={`${translateKey(TASK.labels.cardTitle)} ${index + 1}: ${item.name}`}
    >
      <div className={styles.taskContent}>
        <div className={styles.taskActions}>
          <Button
            variant={BUTTON_VARIANTS.primaryGradient}
            radius={BUTTON_RADIUS.full}
            icon={showIconButton}
            title={showIconButton ? translateKey(TASK.pages.update) : undefined}
            onClick={() => setIsUpdateOpen(true)}
            disabled={!canUpdateTask}
          >
            <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
            {!showIconButton && translateKey(TASK.pages.update)}
          </Button>
        </div>

        <DetailGrid>
          <DetailField
            label={translateKey(TASK.labels.createdTime)}
            value={item.createdTime}
          />
          <DetailField
            label={translateKey(TASK.labels.status)}
            value={
              <Text tone={getTaskStatusTone(item.status)}>{item.status}</Text>
            }
          />
          <DetailField
            label={translateKey(TASK.labels.type)}
            value={item.type}
          />
          <DetailField
            label={translateKey(TASK.labels.executions)}
            value={item.executionCount}
          />
        </DetailGrid>

        <Accordion disabled={!canViewTaskDetail}>
          <Accordion.Item id={DETAIL_ITEM_ID}>
            <Accordion.Trigger id={DETAIL_ITEM_ID}>
              {translateKey(TASK.actions.viewDetail)}
            </Accordion.Trigger>
            <Accordion.Content id={DETAIL_ITEM_ID}>
              <div className={styles.accordionContent}>
                <DetailGrid>
                  <DetailField
                    label={translateKey(TASK.labels.startDate)}
                    value={
                      <Text
                        tone={getTaskStartDateTone(item.startDate, item.status)}
                      >
                        {item.startDate}
                      </Text>
                    }
                  />
                  <DetailField
                    label={translateKey(TASK.labels.dueDate)}
                    value={
                      <Text
                        tone={getTaskDueDateTone(item.dueDate, item.status)}
                      >
                        {item.dueDate}
                      </Text>
                    }
                  />
                  {item.assignees.length > 0 && (
                    <DetailField
                      label={translateKey(TASK.labels.assignees)}
                      value={
                        <TaskAssigneeBadges
                          assignees={item.assignees}
                          currentUserId={user?.id}
                        />
                      }
                      span={2}
                    />
                  )}
                  {item.note && (
                    <DetailField
                      label={translateKey(CK.notes)}
                      value={<RichTextDisplay html={item.note} />}
                      span={2}
                    />
                  )}
                </DetailGrid>

                <MetricRow
                  items={[
                    ...(!isQuantity
                      ? [
                          {
                            label: translateKey(TASK.labels.plannedValue),
                            value: item.plannedValue,
                          },
                        ]
                      : []),
                    ...(!isEffort
                      ? [
                          {
                            label: translateKey(TASK.labels.plannedQuantity),
                            value: item.plannedQuantity,
                          },
                        ]
                      : []),
                    {
                      label: translateKey(TASK.labels.progress),
                      value: item.progress,
                      tone:
                        normalizedTaskProgressValue >= 100
                          ? TEXT_TONES.success
                          : TEXT_TONES.warning,
                      progressPercent: normalizedTaskProgressValue,
                    },
                  ]}
                />

                {item.productivity && (
                  <div className={styles.executionContent}>
                    <ProductivityDetailCard
                      productivity={item.productivity}
                      disabled={!canUpdateProductivity}
                      onEdit={() => setProductivityModalOpen(true)}
                    />
                    <ProductivityUpdateModal
                      phaseId={phaseId}
                      productivity={item.productivity}
                      open={productivityModalOpen}
                      onClose={() => setProductivityModalOpen(false)}
                    />
                  </div>
                )}

                <div className={styles.executionContent}>
                  <ExecutionTableSection
                    phaseId={phaseId}
                    taskId={item.id}
                    taskName={item.name}
                    taskStartDate={item.rawStartDate}
                    taskDueDate={item.rawDueDate}
                    taskProgressValue={normalizedTaskProgressValue}
                    title={translateKey(EXECUTION.headings.list)}
                    executions={item.executions}
                    disableCreateExecution={disableCreateExecution}
                  />
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion>

        <TaskUpdateModal
          task={item}
          phaseId={phaseId}
          phaseName={phaseName}
          phaseStartDate={phaseStartDate}
          phaseDueDate={phaseDueDate}
          open={isUpdateOpen}
          onClose={() => setIsUpdateOpen(false)}
          onSuccess={onTaskUpdated}
        />
      </div>
    </Card>
  );
}
