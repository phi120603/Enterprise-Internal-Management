import { PlanForm } from "@/features/planning/components/plan";
import { useCreatePlanMutation } from "@/features/planning/hooks/mutation/plan";
import { useLocation } from "react-router-dom";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import {
  DEFAULT_PLAN_FORM,
  PLAN_TYPE_DOMAIN_TO_DTO,
  PLAN_TYPE,
  type PlanFormData,
} from "@/features/planning/entities/plan";
import { usePlanCreateContext } from "@/features/planning/hooks/plan";
import styles from "./CreatePlanPage.module.css";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useMemo, useState } from "react";
import { mapCreatePlanError } from "@/features/planning/utils";
import { DATA_FORM_MODES } from "@/types";
import { Toast, translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { clearFormData } from "@/utils";
import { LOCAL_STORAGE_KEYS } from "@/data/config/local-storage-keys";
import { useDirtyFormNavigation } from "@/hooks/ui";
import { Card } from "@/components/ui/card";

const PLAN = LOCALE_KEYS.planning.plan;

type CreatePlanLocationState = {
  planType?: string;
  projectId?: string;
  projectName?: string;
};

export function CreatePlanPage() {
  const location = useLocation();
  const locationState = (location.state ?? {}) as CreatePlanLocationState;

  const planType =
    locationState.planType === PLAN_TYPE.production
      ? PLAN_TYPE.production
      : PLAN_TYPE.design;

  const isProduction = planType === PLAN_TYPE.production;
  const planDtoType = PLAN_TYPE_DOMAIN_TO_DTO[planType];

  const { designPlan } = usePlanCreateContext({
    projectId: locationState.projectId ?? "",
    planType: planDtoType,
  });

  const designPlanOptions = useMemo(() => {
    if (!isProduction) return [];
    if (!designPlan) return [];

    return [
      {
        value: designPlan.id,
        label: designPlan.name,
        startDate: designPlan.startDate,
        dueDate: designPlan.dueDate,
      },
    ];
  }, [designPlan, isProduction]);

  const initialValues: PlanFormData = {
    ...DEFAULT_PLAN_FORM,
    planType,
    projectId: locationState.projectId ?? "",
    projectName: locationState.projectName ?? "",
  };

  const [apiError, setApiError] = useState<string | undefined>();
  const { setIsFormDirty, setRedirectTarget } = useDirtyFormNavigation();
  const createPlanMutation = useCreatePlanMutation();

  const handleSubmit = async (data: PlanFormData) => {
    setApiError(undefined);

    try {
      const newPlan = await createPlanMutation.mutateAsync(data);

      Toast.success(translateKey(LOCALE_KEYS.common.createSuccess));
      clearFormData(LOCAL_STORAGE_KEYS.PLAN_FORM);
      setIsFormDirty(false);

      setRedirectTarget({ path: ROUTES.planning.planDetail.to(newPlan.id) });
    } catch (err) {
      const message = mapCreatePlanError(err);
      setApiError(message);
    }
  };

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <PageTitle
          title={translateKey(PLAN.pages.create)}
          backText={
            locationState.projectId
              ? MESSAGES.navigation.backToDetail.project
              : undefined
          }
          backHref={
            locationState.projectId
              ? ROUTES.planning.projectDetail.to(locationState.projectId)
              : undefined
          }
        />
      </div>

      <Card>
        <PlanForm
          mode={DATA_FORM_MODES.create}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          pending={createPlanMutation.isPending}
          apiError={apiError}
          onClearApiError={() => setApiError(undefined)}
          designPlans={designPlanOptions}
          onDirtyChange={setIsFormDirty}
        />
      </Card>
    </section>
  );
}
