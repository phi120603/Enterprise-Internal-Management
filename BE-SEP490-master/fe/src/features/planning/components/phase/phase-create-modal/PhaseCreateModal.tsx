import { useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useCreatePhaseMutation } from "../../../hooks/mutation/phase";
import { mapCreatePhaseError } from "../../../utils";
import {
  type PhaseFormData,
  DEFAULT_PHASE_FORM,
} from "../../../entities/phase";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PhaseForm } from "../phase-form";
import { DATA_FORM_MODES } from "@/types";

type PhaseCreateModalProps = {
  planId: string;
  planName?: string;
  planStartDate?: string;
  planDueDate?: string;
  open: boolean;
  onClose: () => void;
  onSuccess?: (phaseId: string) => void;
};

const PHASE = LOCALE_KEYS.planning.phase;

export function PhaseCreateModal({
  planId,
  planName,
  planStartDate,
  planDueDate,
  open,
  onClose,
  onSuccess,
}: PhaseCreateModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const isFullScreen = useModalFullScreen();
  const createPhaseMutation = useCreatePhaseMutation();
  const { resetDirty, handleRequestClose, handleDirtyChange } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onBeforeClose: () => setApiError(undefined),
    });

  async function handleSubmit(data: PhaseFormData) {
    setApiError(undefined);
    try {
      const created = await createPhaseMutation.mutateAsync({
        ...data,
        planId,
      });
      onSuccess?.(created.id);
      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      resetDirty();
      onClose();
    } catch (err) {
      setApiError(mapCreatePhaseError(err));
    }
  }

  const initialValues = useMemo<PhaseFormData>(
    () => ({
      ...DEFAULT_PHASE_FORM,
      planId,
      planName: planName ?? "",
      planStartDate: planStartDate ?? "",
      planDueDate: planDueDate ?? "",
    }),
    [planId, planName, planStartDate, planDueDate],
  );

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(PHASE.pages.create)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <PhaseForm
        mode={DATA_FORM_MODES.create}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={createPhaseMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
      />
    </Modal>
  );
}
