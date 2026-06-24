import { useNavigate, useParams } from "react-router-dom";
import { useMemo } from "react";
import { useProjectDetail } from "@/features/planning/hooks/project";
import { ProjectDetail } from "@/features/planning/components/project";
import { PlanTableSection } from "@/features/planning/components/plan";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button/EditDataButton";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useIconButton } from "@/hooks/ui";
import styles from "./ProjectDetailPage.module.css";
import { mapProjectDetailError } from "@/features/planning/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import { mapProjectDetailDomainToUi } from "@/features/planning/entities/project";
import {
  mapPlanTableDomainToUi,
  PLAN_TYPE,
} from "@/features/planning/entities/plan";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";

const PROJECT = LOCALE_KEYS.planning.project;
const PLAN = LOCALE_KEYS.planning.plan;

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    response,
    loading: loadingProject,
    error: errorProject,
  } = useProjectDetail({ id: id ?? "" });
  const project = response?.project ?? null;
  const canUpdateProject = response?.perms.canUpdateProject ?? false;
  const canViewPlanDetail = response?.perms.canViewPlanDetail ?? false;
  const canCreateDesignPlan = response?.perms.canCreateDesignPlan ?? false;
  const canCreateProductionPlan =
    response?.perms.canCreateProductionPlan ?? false;
  const errorMessage = errorProject
    ? mapProjectDetailError(errorProject)
    : undefined;
  const projectUi = useMemo(
    () => (project ? mapProjectDetailDomainToUi(project) : undefined),
    [project],
  );
  const designPlans = useMemo(
    () =>
      (project?.plans ?? []).filter((plan) => plan.type === PLAN_TYPE.design),
    [project],
  );
  const productionPlans = useMemo(
    () =>
      (project?.plans ?? []).filter(
        (plan) => plan.type === PLAN_TYPE.production,
      ),
    [project],
  );
  const designPlanItems = useMemo(
    () => designPlans.map(mapPlanTableDomainToUi),
    [designPlans],
  );
  const productionPlanItems = useMemo(
    () => productionPlans.map(mapPlanTableDomainToUi),
    [productionPlans],
  );

  const showIconButton = useIconButton();

  const handleViewPlanDetail = (planId: string) => {
    navigate(ROUTES.planning.planDetail.to(planId));
  };

  const handleAddDesignPlan = () => {
    navigate(ROUTES.planning.createPlan.path, {
      state: {
        planType: PLAN_TYPE.design,
        projectId: id,
        projectName: projectUi?.name,
      },
    });
  };

  const handleAddProductionPlan = () => {
    navigate(ROUTES.planning.createPlan.path, {
      state: {
        planType: PLAN_TYPE.production,
        projectId: id,
        projectName: projectUi?.name,
      },
    });
  };

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.planning.projects.path}
        backText={MESSAGES.navigation.backToList.project}
        message={translateKey(PROJECT.errors.invalidId)}
      />
    );
  }

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(PROJECT.pages.detail)}
            backText={MESSAGES.navigation.backToList.project}
            backHref={ROUTES.planning.projects.path}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                to={ROUTES.planning.updateProject.to(id)}
                disabled={!canUpdateProject}
              />
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  to={ROUTES.planning.updateProject.to(id)}
                  disabled={!canUpdateProject}
                  iconOnly
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={loadingProject}
        error={!!errorProject}
        errorMessage={errorMessage}
        isEmpty={!project}
        emptyMessage={translateKey(PROJECT.errors.notFound)}
      >
        <ProjectDetail projectUi={projectUi!} />

        <div className={styles.planList}>
          <PlanTableSection
            title={translateKey(PLAN.sections.designPlanList)}
            plans={designPlanItems}
            onViewDetail={handleViewPlanDetail}
            onAdd={handleAddDesignPlan}
            viewDetailDisabled={!canViewPlanDetail}
            addDisabled={!canCreateDesignPlan}
          />

          <PlanTableSection
            title={translateKey(PLAN.sections.productionPlanList)}
            plans={productionPlanItems}
            onViewDetail={handleViewPlanDetail}
            onAdd={handleAddProductionPlan}
            viewDetailDisabled={!canViewPlanDetail}
            addDisabled={!canCreateProductionPlan}
          />
        </div>
      </DataState>
    </section>
  );
}
