import { useState } from "react";
import { DetailField, DetailGrid } from "@/components/composite/detail";
import { Card } from "@/components/ui/card";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button/Button";
import { Modal } from "@/components/composite/feedback/modal";
import { useModalFullScreen } from "@/hooks/ui";
import { useBreakpoint } from "@/hooks/ui/breakpoint";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type TaskUi } from "../../../../../entities/task";
import { TASK_UI_TYPE } from "../../../../../entities/task/task.ui";
import { ExecutionTableSection } from "../../../../execution";
import { ProductivityUpdateModal } from "../../../../productivity";
import styles from "../TaskCardList.module.css";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { Divider } from "@/components/ui/divider";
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
  data: TaskUi[];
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

export function TaskDetailModal({
  data,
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
  const isModalFullScreen = useModalFullScreen();
  const [openTaskId, setOpenTaskId] = useState<string | null>(null);
  const [productivityModalOpen, setProductivityModalOpen] = useState(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const openTask = data.find((t) => t.id === openTaskId) ?? null;
  const isEffort = openTask?.type === TASK_UI_TYPE.effort;
  const isQuantity = openTask?.type === TASK_UI_TYPE.quantity;
  const showIconButton = useBreakpoint("xs");
  const taskProgressValue = Number.parseFloat(
    openTask?.progress?.replace("%", "") ?? "0",
  );
  const normalizedTaskProgressValue = Number.isFinite(taskProgressValue)
    ? taskProgressValue
    : 0;
  const disableCreateExecution = !openTask?.canCreateExecution;

  return (
    <>
      {data.map((item, index) => (
        <Card
          key={item.id}
          tabIndex={-1}
          data-task-id={item.id}
          title={`${translateKey(TASK.labels.cardTitle)} ${index + 1}: ${item.name}`}
        >
          <div className={styles.taskContent}>
            <DetailGrid>
              <DetailField
                label={translateKey(TASK.labels.status)}
                value={
                  <Text tone={getTaskStatusTone(item.status)}>
                    {item.status}
                  </Text>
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

            <Button
              variant={BUTTON_VARIANTS.primaryGradient}
              onClick={() => setOpenTaskId(item.id)}
              className={styles.detailButton}
              disabled={!canViewTaskDetail}
            >
              {translateKey(TASK.actions.viewDetail)}
            </Button>
          </div>
        </Card>
      ))}

      <Modal
        open={openTask !== null}
        onClose={() => setOpenTaskId(null)}
        title={openTask?.name}
        fullScreen={isModalFullScreen}
      >
        {openTask && (
          <div className={styles.modalContent}>
            <div className={styles.taskActions}>
              <Button
                variant={BUTTON_VARIANTS.primaryGradient}
                radius={BUTTON_RADIUS.full}
                icon={showIconButton}
                title={
                  showIconButton ? translateKey(TASK.pages.update) : undefined
                }
                onClick={() => setIsUpdateOpen(true)}
                disabled={!canUpdateTask}
              >
                <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
                {!showIconButton && translateKey(TASK.pages.update)}
              </Button>
            </div>

            <DetailGrid>
              <DetailField
                label={translateKey(TASK.labels.status)}
                value={
                  <Text tone={getTaskStatusTone(openTask.status)}>
                    {openTask.status}
                  </Text>
                }
              />
              <DetailField
                label={translateKey(TASK.labels.type)}
                value={openTask.type}
              />
              <DetailField
                label={translateKey(TASK.labels.executions)}
                value={openTask.executionCount}
              />
              <DetailField
                label={translateKey(TASK.labels.startDate)}
                value={
                  <Text
                    tone={getTaskStartDateTone(
                      openTask.startDate,
                      openTask.status,
                    )}
                  >
                    {openTask.startDate}
                  </Text>
                }
              />
              <DetailField
                label={translateKey(TASK.labels.dueDate)}
                value={
                  <Text
                    tone={getTaskDueDateTone(openTask.dueDate, openTask.status)}
                  >
                    {openTask.dueDate}
                  </Text>
                }
              />
              {openTask.assignees.length > 0 && (
                <DetailField
                  label={translateKey(TASK.labels.assignees)}
                  value={
                    <TaskAssigneeBadges
                      assignees={openTask.assignees}
                      currentUserId={user?.id}
                    />
                  }
                  span={2}
                />
              )}
              {openTask.note && (
                <DetailField
                  label={translateKey(CK.notes)}
                  value={<RichTextDisplay html={openTask.note} />}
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
                        value: openTask.plannedValue,
                      },
                    ]
                  : []),
                ...(!isEffort
                  ? [
                      {
                        label: translateKey(TASK.labels.plannedQuantity),
                        value: openTask.plannedQuantity,
                      },
                    ]
                  : []),
                {
                  label: translateKey(TASK.labels.progress),
                  value: openTask.progress,
                  tone:
                    normalizedTaskProgressValue >= 100
                      ? TEXT_TONES.success
                      : TEXT_TONES.warning,
                  progressPercent: normalizedTaskProgressValue,
                },
              ]}
            />

            {openTask.productivity && (
              <>
                <Divider />

                <div className={styles.sectionHeader}>
                  <span className={styles.sectionTitle}>
                    {translateKey(LOCALE_KEYS.setting.productivitySectionTitle)}
                  </span>
                  <Button
                    variant={BUTTON_VARIANTS.primaryGradient}
                    radius={BUTTON_RADIUS.full}
                    icon={showIconButton}
                    title={
                      showIconButton
                        ? translateKey(LOCALE_KEYS.common.updateAction)
                        : undefined
                    }
                    onClick={() => setProductivityModalOpen(true)}
                    disabled={!canUpdateProductivity}
                  >
                    <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
                    {!showIconButton &&
                      translateKey(LOCALE_KEYS.common.updateAction)}
                  </Button>
                </div>

                <DetailGrid>
                  <DetailField
                    label={translateKey(LOCALE_KEYS.setting.productivityValue)}
                    value={String(openTask.productivity.productivity)}
                  />
                  <DetailField
                    label={translateKey(LOCALE_KEYS.setting.productivityUnit)}
                    value={openTask.productivity.unit}
                  />
                  <DetailField
                    label={translateKey(
                      LOCALE_KEYS.setting.productivityWorkingHoursPerDay,
                    )}
                    value={String(openTask.productivity.workingHoursPerDay)}
                  />
                </DetailGrid>

                <ProductivityUpdateModal
                  phaseId={phaseId}
                  productivity={openTask.productivity}
                  open={productivityModalOpen}
                  onClose={() => setProductivityModalOpen(false)}
                />
              </>
            )}

            <Divider />

            <div className={styles.executionContentModal}>
              <ExecutionTableSection
                phaseId={phaseId}
                taskId={openTask.id}
                taskName={openTask.name}
                taskStartDate={openTask.rawStartDate}
                taskDueDate={openTask.rawDueDate}
                taskProgressValue={normalizedTaskProgressValue}
                title={translateKey(EXECUTION.headings.list)}
                executions={openTask.executions}
                useCard={false}
                disableCreateExecution={disableCreateExecution}
              />
            </div>

            <TaskUpdateModal
              task={openTask}
              phaseId={phaseId}
              phaseName={phaseName}
              phaseStartDate={phaseStartDate}
              phaseDueDate={phaseDueDate}
              open={isUpdateOpen}
              onClose={() => setIsUpdateOpen(false)}
              onSuccess={onTaskUpdated}
            />
          </div>
        )}
      </Modal>
    </>
  );
}
