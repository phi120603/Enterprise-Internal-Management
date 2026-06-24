import { useEffect, useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES } from "@/types";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/data/config/query/query.config";
import { useCreateTaskMutation } from "../../../../hooks/mutation/task";
import { usePlanningAssignees } from "../../../../hooks/task/usePlanningAssignees";
import { mapCreateTaskError } from "../../../../utils";
import {
  type TaskFormData,
  DEFAULT_TASK_FORM,
} from "../../../../entities/task";
import { PLAN_UI_TYPE, type PlanUiType } from "../../../../entities/plan";
import { TaskForm } from "../task-form";

type TaskCreateModalProps = {
  phaseId: string;
  phaseName?: string;
  phaseStartDate?: string;
  phaseDueDate?: string;
  planType: PlanUiType;
  open: boolean;
  onClose: () => void;
  onSuccess?: (taskId: string) => void;
};

const TASK = LOCALE_KEYS.planning.task;

export function TaskCreateModal({
  phaseId,
  phaseName,
  phaseStartDate,
  phaseDueDate,
  planType,
  open,
  onClose,
  onSuccess,
}: TaskCreateModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const queryClient = useQueryClient();
  const isFullScreen = useModalFullScreen();
  const createTaskMutation = useCreateTaskMutation();
  const assigneeOptions = usePlanningAssignees();
  const { resetDirty, handleRequestClose, handleDirtyChange } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onBeforeClose: () => setApiError(undefined),
    });

  useEffect(() => {
    if (!open) {
      return;
    }

    void queryClient.invalidateQueries({
      queryKey: [...QUERY_KEYS.system.users, "planning-assignees"],
    });
  }, [open, queryClient]);

  async function handleSubmit(data: TaskFormData) {
    setApiError(undefined);
    try {
      const created = await createTaskMutation.mutateAsync({
        ...data,
        phaseId,
      });
      onSuccess?.(created.id);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      resetDirty();
      onClose();
    } catch (err) {
      setApiError(mapCreateTaskError(err));
    }
  }

  const isDesign = planType === PLAN_UI_TYPE.design;
  const defaultTaskType = isDesign ? "EFFORT" : "QUANTITY";
  const defaultUnit = isDesign ? "điểm/ngày" : "sản phẩm/ngày";
  const shouldShowProductivitySection = !isDesign;

  const initialValues = useMemo<TaskFormData>(
    () => ({
      ...DEFAULT_TASK_FORM,
      phaseId,
      phaseName: phaseName ?? "",
      phaseStartDate: phaseStartDate ?? "",
      phaseDueDate: phaseDueDate ?? "",
      taskType: defaultTaskType,
      unit: defaultUnit,
      productivity: "1",
      workingHoursPerDay: "8",
    }),
    [
      phaseId,
      phaseName,
      phaseStartDate,
      phaseDueDate,
      defaultTaskType,
      defaultUnit,
    ],
  );

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(TASK.pages.create)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <TaskForm
        mode={DATA_FORM_MODES.create}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={createTaskMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
        showProductivitySection={shouldShowProductivitySection}
        assigneeOptions={assigneeOptions}
      />
    </Modal>
  );
}
