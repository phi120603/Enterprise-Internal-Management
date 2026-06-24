import { useEffect, useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { useUpdateTaskMutation } from "../../../../hooks/mutation/task";
import { usePlanningAssignees } from "../../../../hooks/task/usePlanningAssignees";
import { mapUpdateTaskError } from "../../../../utils";
import { type TaskFormData, type TaskUi } from "../../../../entities/task";
import { TaskForm } from "../task-form";

type TaskUpdateModalProps = {
  task: TaskUi;
  phaseId: string;
  phaseName?: string;
  phaseStartDate?: string;
  phaseDueDate?: string;
  open: boolean;
  onClose: () => void;
  onSuccess?: (taskId: string) => void;
};

const TASK = LOCALE_KEYS.planning.task;

export function TaskUpdateModal({
  task,
  phaseId,
  phaseName,
  phaseStartDate,
  phaseDueDate,
  open,
  onClose,
  onSuccess,
}: TaskUpdateModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const queryClient = useQueryClient();
  const isFullScreen = useModalFullScreen();
  const updateTaskMutation = useUpdateTaskMutation();
  const assigneeOptions = usePlanningAssignees();

  useEffect(() => {
    if (!open) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: [...QUERY_KEYS.system.users, "planning-assignees"],
    });
  }, [open, queryClient]);

  const { resetDirty, handleRequestClose, handleDirtyChange } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onBeforeClose: () => setApiError(undefined),
    });

  async function handleSubmit(data: TaskFormData) {
    setApiError(undefined);
    try {
      await updateTaskMutation.mutateAsync({ id: task.id, data });
      onSuccess?.(task.id);
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      resetDirty();
      onClose();
    } catch (err) {
      setApiError(mapUpdateTaskError(err));
    }
  }

  const initialValues = useMemo<TaskFormData>(
    () => ({
      phaseId,
      phaseName: phaseName ?? "",
      phaseStartDate: phaseStartDate ?? "",
      phaseDueDate: phaseDueDate ?? "",
      name: task.name,
      startDate: task.rawStartDate,
      dueDate: task.rawDueDate,
      taskType: task.taskTypeValue,
      plannedValue: task.rawPlannedValue,
      plannedQuantity: task.rawPlannedQuantity,
      note: task.note,
      productivity: task.productivity
        ? String(task.productivity.productivity)
        : "1",
      unit: task.productivity?.unit ?? "unit/day",
      workingHoursPerDay: task.productivity
        ? String(task.productivity.workingHoursPerDay)
        : "8",
      assignees: task.assigneeIds ?? [],
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [task.id, phaseId, phaseName, phaseStartDate, phaseDueDate],
  );

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(TASK.pages.update)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <TaskForm
        mode={DATA_FORM_MODES.update}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={updateTaskMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
        showProductivitySection={false}
        assigneeOptions={assigneeOptions}
      />
    </Modal>
  );
}
