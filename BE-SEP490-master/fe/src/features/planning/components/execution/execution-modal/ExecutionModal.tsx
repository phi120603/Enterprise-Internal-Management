import { useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { DATA_FORM_MODES } from "@/types";
import {
  DEFAULT_EXECUTION_FORM,
  mapExecutionUiToForm,
  type ExecutionFormData,
  type ExecutionUi,
} from "../../../entities/execution";
import { useCreateExecutionMutation } from "../../../hooks/mutation/execution";
import { mapCreateExecutionError } from "../../../utils";
import { ExecutionForm } from "./execution-form";

type ExecutionModalProps = {
  phaseId: string;
  taskId: string;
  taskName?: string;
  minStartDate?: string;
  maxDueDate?: string;
  minProgress?: number;
  execution?: ExecutionUi | null;
  open: boolean;
  onClose: () => void;
};

const EXECUTION = LOCALE_KEYS.planning.execution;

export function ExecutionModal({
  phaseId,
  taskId,
  taskName,
  minStartDate,
  maxDueDate,
  minProgress,
  execution,
  open,
  onClose,
}: ExecutionModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const isFullScreen = useModalFullScreen();
  const createExecutionMutation = useCreateExecutionMutation();
  const { resetDirty, handleRequestClose, handleDirtyChange } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onBeforeClose: () => setApiError(undefined),
    });

  const initialValues = useMemo<ExecutionFormData>(() => {
    if (execution) {
      return mapExecutionUiToForm(
        execution,
        taskId,
        taskName ?? "",
        minStartDate ?? "",
        maxDueDate ?? "",
      );
    }
    return {
      ...DEFAULT_EXECUTION_FORM,
      taskId,
      taskName: taskName ?? "",
      taskStartDate: minStartDate ?? "",
      taskDueDate: maxDueDate ?? "",
    };
  }, [execution, taskId, taskName, minStartDate, maxDueDate]);

  async function handleSubmit(data: ExecutionFormData) {
    setApiError(undefined);

    try {
      await createExecutionMutation.mutateAsync({ phaseId, data });
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));

      resetDirty();
      onClose();
    } catch (err) {
      setApiError(mapCreateExecutionError(err));
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(EXECUTION.pages.create)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <ExecutionForm
        mode={DATA_FORM_MODES.create}
        initialValues={initialValues}
        minStartDate={minStartDate}
        minProgress={minProgress}
        onSubmit={handleSubmit}
        pending={createExecutionMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
      />
    </Modal>
  );
}
