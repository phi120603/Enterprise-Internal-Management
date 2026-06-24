import { useMemo, useState } from "react";
import { Modal, MODAL_WIDTH } from "@/components/composite/feedback/modal";
import { useDirtyModalCloseGuard } from "@/hooks/ui";
import { useModalFullScreen } from "@/hooks/ui/breakpoint";
import { useUpdatePlanMutation } from "../../../../hooks/mutation/plan";
import { useProjectDetail } from "../../../../hooks/project";
import { mapUpdatePlanError } from "../../../../utils";
import {
  type PlanFormData,
  mapPlanDomainToForm,
  PLAN_STATUS,
  type PlanDetailDomain,
  PLAN_TYPE,
} from "../../../../entities/plan";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { PlanForm } from "../../plan-form";
import { DATA_FORM_MODES } from "@/types";

type PlanUpdateModalProps = {
  plan: PlanDetailDomain;
  open: boolean;
  onClose: () => void;
  onDirtyChange?: (dirty: boolean) => void;
};

const PLAN = LOCALE_KEYS.planning.plan;

export function PlanUpdateModal({
  plan,
  open,
  onClose,
  onDirtyChange,
}: PlanUpdateModalProps) {
  const [apiError, setApiError] = useState<string | undefined>();
  const isFullScreen = useModalFullScreen();
  const updatePlanMutation = useUpdatePlanMutation();
  const projectDetailQuery = useProjectDetail({ id: plan.project.id });
  const project = projectDetailQuery.response?.project ?? null;
  const { handleDirtyChange, resetDirty, handleRequestClose } =
    useDirtyModalCloseGuard({
      open,
      onClose,
      onDirtyChange,
      onBeforeClose: () => setApiError(undefined),
    });

  async function handleSubmit(data: PlanFormData) {
    setApiError(undefined);
    try {
      await updatePlanMutation.mutateAsync({ id: plan.id, data });
      Toast.success(translateKey(LOCALE_KEYS.common.updateSuccess));
      resetDirty();
      onClose();
    } catch (err) {
      setApiError(mapUpdatePlanError(err));
    }
  }

  const initialValues = mapPlanDomainToForm(plan);
  const designPlans = useMemo(() => {
    if (plan.type !== PLAN_TYPE.production) return [];

    return (project?.plans ?? [])
      .filter(
        (projectPlan) =>
          projectPlan.type === PLAN_TYPE.design &&
          (projectPlan.status === PLAN_STATUS.done ||
            projectPlan.id === plan.designPlanId),
      )
      .map((projectPlan) => ({
        value: projectPlan.id,
        label: projectPlan.name,
        startDate: projectPlan.startDate,
        dueDate: projectPlan.dueDate,
      }));
  }, [plan.designPlanId, plan.type, project?.plans]);

  return (
    <Modal
      open={open}
      onClose={handleRequestClose}
      title={translateKey(PLAN.pages.update)}
      width={MODAL_WIDTH.md}
      fullScreen={isFullScreen}
    >
      <PlanForm
        mode={DATA_FORM_MODES.update}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        pending={updatePlanMutation.isPending}
        apiError={apiError}
        onClearApiError={() => setApiError(undefined)}
        designPlans={designPlans}
        onDirtyChange={handleDirtyChange}
      />
    </Modal>
  );
}
