import { useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useUpdatePhaseMutation } from "../../../hooks/mutation/phase";
import { mapUpdatePhaseError } from "../../../utils";
import {
  type PhaseDetailDomain,
  type PhaseFormData,
  mapPhaseDomainToForm,
} from "../../../entities/phase";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PhaseForm } from "../phase-form";
import { DATA_FORM_MODES } from "@/types";

type PhaseUpdateModalProps = {
  phase: PhaseDetailDomain;
  planName?: string;
  planStartDate?: string;
  planDueDate?: string;
  open: boolean;
  onClose: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  onSuccess?: (phaseId: string) => void;
};

const PHASE = LOCALE_KEYS.planning.phase;

export function PhaseUpdateModal({
  phase,
  planName,
  planStartDate,
  planDueDate,
  open,
  onClose,
  onDirtyChange,
  onSuccess,
}: PhaseUpdateModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const isFullScreen = useModalFullScreen();
  const updatePhaseMutation = useUpdatePhaseMutation();
  const { handleDirtyChange, resetDirty, handleRequestClose } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onDirtyChange,
      onBeforeClose: () => setApiError(undefined),
    });

  async function handleSubmit(data: PhaseFormData) {
    setApiError(undefined);
    try {
      await updatePhaseMutation.mutateAsync({ id: phase.id, data });
      onSuccess?.(phase.id);
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      resetDirty();
      onClose();
    } catch (err) {
      setApiError(mapUpdatePhaseError(err));
    }
  }

  const initialValues = useMemo<PhaseFormData>(
    () => ({
      ...mapPhaseDomainToForm(phase),
      planName: planName ?? "",
      planStartDate: planStartDate ?? "",
      planDueDate: planDueDate ?? "",
    }),
    [phase, planName, planStartDate, planDueDate],
  );

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(PHASE.pages.update)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <PhaseForm
        mode={DATA_FORM_MODES.update}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={updatePhaseMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        onDirtyChange={handleDirtyChange}
      />
    </Modal>
  );
}
