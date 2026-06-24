import { useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { usePlanDetail } from "@/features/planning/hooks/plan";
import { PlanDetail } from "@/features/planning/components/plan";
import { PlanCollectionSection } from "@/features/planning/components/plan/plan-detail/plan-collection-section";
import { PlanUpdateModal } from "@/features/planning/components/plan/plan-detail/plan-update-modal";
import { ROUTES } from "@/data/config/routing/routes";
import { MESSAGES } from "@/data/constants/messages";
import { PageTitle } from "@/components/composite/page-title/PageTitle";
import { useNavigationBlocker } from "@/hooks/ui";
import { useBreakpoint } from "@/hooks/ui/breakpoint";
import styles from "./PlanDetailPage.module.css";
import { mapPlanDetailError } from "@/features/planning/utils";
import { DataState } from "@/components/states/DataState";
import { InvalidIdState } from "@/components/states/invalid-id-state";
import {
  mapPlanDetailDomainToUi,
  PLAN_UI_TYPE,
  type PlanDetailDomain,
} from "@/features/planning/entities/plan";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  PhaseCard,
  PhaseCreateModal,
} from "@/features/planning/components/phase";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
} from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { EditDataButton } from "@/components/composite/buttons/edit-data-button";
import {
  TableOfContents,
  type TocEntry,
} from "@/components/composite/table-of-contents";
import { ContentsButton } from "@/components/composite/buttons/contents-button";

const PLAN = LOCALE_KEYS.planning.plan;
const PHASE = LOCALE_KEYS.planning.phase;

type FocusTarget = { type: "phase"; id: string } | { type: "task"; id: string };

export function PlanDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isCreatePhaseOpen, setIsCreatePhaseOpen] = useState(false);
  const [isUpdatePlanOpen, setIsUpdatePlanOpen] = useState(false);
  const [isUpdatePlanDirty, setIsUpdatePlanDirty] = useState(false);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);

  const {
    response,
    loading: loadingPlan,
    error: errorPlan,
  } = usePlanDetail({ id: id ?? "" });
  const plan = response?.plan ?? null;
  const canUpdatePlan = response?.perms.canUpdatePlan ?? false;
  const canCreatePhase = response?.perms.canCreatePhase ?? false;
  const canViewPhaseDetail = response?.perms.canViewPhaseDetail ?? false;
  const canUpdatePhase = response?.perms.canUpdatePhase ?? false;
  const canCreateTask = response?.perms.canCreateTask ?? false;
  const canViewTaskDetail = response?.perms.canViewTaskDetail ?? false;
  const canUpdateTask = response?.perms.canUpdateTask ?? false;
  const canUpdateProductivity = response?.perms.canUpdateProductivity ?? false;
  const canViewDrawingDetail = response?.perms.canViewDrawingDetail ?? false;
  const canCreateDrawing = response?.perms.canCreateDrawing ?? false;
  const errorMessage = errorPlan ? mapPlanDetailError(errorPlan) : undefined;
  const planUi = useMemo(
    () => (plan ? mapPlanDetailDomainToUi(plan) : undefined),
    [plan],
  );
  const showIconButton = useBreakpoint("xs");

  const [tocOpen, setTocOpen] = useState(false);

  const tocEntries = useMemo<TocEntry[]>(() => {
    if (!planUi) return [];
    const entries: TocEntry[] = [
      {
        id: "toc-plan-detail",
        label: translateKey(PLAN.pages.detail),
        level: 1,
      },
    ];
    if (planUi.type === PLAN_UI_TYPE.design) {
      entries.push({
        id: "toc-plan-collection",
        label: translateKey(LOCALE_KEYS.rd.collection.pages.list),
        level: 1,
      });
    }
    if (planUi.phases.length > 0) {
      entries.push({
        id: "toc-phase-heading",
        label: translateKey(PHASE.pages.list),
        level: 1,
        noLink: true,
      });
    }
    planUi.phases.forEach((phase, index) => {
      entries.push({
        id: `toc-phase-${index}`,
        label: `${translateKey(PHASE.labels.cardTitle)} ${index + 1}: ${phase.name}`,
        level: 2,
      });
    });
    return entries;
  }, [planUi]);

  useNavigationBlocker({
    when: () => isUpdatePlanOpen && isUpdatePlanDirty,
  });

  const isLoading = loadingPlan;

  useEffect(() => {
    if (!focusTarget) return;

    const selector =
      focusTarget.type === "phase"
        ? `[data-phase-id="${focusTarget.id}"]`
        : `[data-task-id="${focusTarget.id}"]`;
    const target = document.querySelector<HTMLElement>(selector);

    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.focus({ preventScroll: true });
    setFocusTarget(null);
  }, [focusTarget, planUi]);

  if (!id) {
    return (
      <InvalidIdState
        backHref={ROUTES.planning.projects.path}
        backText={MESSAGES.navigation.backToList.project}
        message={translateKey(PLAN.errors.invalidId)}
      />
    );
  }

  const backHref = plan?.project?.id
    ? ROUTES.planning.projectDetail.to(plan.project.id)
    : ROUTES.planning.projects.path;
  const backText = plan?.project?.id
    ? MESSAGES.navigation.backToDetail.project
    : MESSAGES.navigation.backToList.project;

  function handleOpenPlanUpdate() {
    setIsUpdatePlanOpen(true);
  }

  function handleClosePlanUpdate() {
    setIsUpdatePlanDirty(false);
    setIsUpdatePlanOpen(false);
  }

  const canEditPlan = !!plan && canUpdatePlan;

  return (
    <section className={styles.pageContent}>
      <div className={styles.header}>
        <div className={styles.leftHeaderSection}>
          <PageTitle
            title={translateKey(PLAN.pages.detail)}
            backText={backText}
            backHref={backHref}
          />
        </div>

        <div className={styles.rightHeaderSection}>
          {!showIconButton && (
            <div className={styles.mainActions}>
              <EditDataButton
                onClick={handleOpenPlanUpdate}
                disabled={!canEditPlan}
                label={translateKey(PLAN.pages.update)}
              />
              <Button
                variant={BUTTON_VARIANTS.primaryGradient}
                radius={BUTTON_RADIUS.full}
                onClick={() => setIsCreatePhaseOpen(true)}
                disabled={!canCreatePhase}
              >
                <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
                {translateKey(PHASE.pages.create)}
              </Button>
            </div>
          )}
          {showIconButton && (
            <div className={styles.xsActionRow}>
              <div className={styles.xsActionsRight}>
                <EditDataButton
                  iconOnly
                  onClick={handleOpenPlanUpdate}
                  disabled={!canEditPlan}
                  label={translateKey(PLAN.pages.update)}
                />
                <Button
                  icon
                  variant={BUTTON_VARIANTS.primaryGradient}
                  radius={BUTTON_RADIUS.full}
                  title={translateKey(PHASE.pages.create)}
                  onClick={() => setIsCreatePhaseOpen(true)}
                  disabled={!canCreatePhase}
                >
                  <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      <DataState
        loading={isLoading}
        error={!!errorPlan}
        errorMessage={errorMessage}
        isEmpty={!plan}
        emptyMessage={translateKey(PLAN.errors.notFound)}
      >
        <PlanDetail planUi={planUi!} id="toc-plan-detail" />

        {planUi && planUi.type === PLAN_UI_TYPE.design && (
          <PlanCollectionSection
            planId={planUi.id}
            collections={planUi.collections}
            canCreateDrawing={canCreateDrawing}
            canViewDrawingDetail={canViewDrawingDetail}
            id="toc-plan-collection"
          />
        )}

        {planUi && planUi.phases.length > 0 && (
          <div className={styles.phaseList}>
            <PhaseCard
              phases={planUi.phases}
              planType={planUi.type}
              canViewPhaseDetail={canViewPhaseDetail}
              canUpdatePhase={canUpdatePhase}
              canCreateTask={canCreateTask}
              canViewTaskDetail={canViewTaskDetail}
              canUpdateTask={canUpdateTask}
              canUpdateProductivity={canUpdateProductivity}
              planName={planUi.name}
              planStartDate={plan?.startDate?.slice(0, 10)}
              planDueDate={plan?.dueDate?.slice(0, 10)}
              getPhaseId={(index) => `toc-phase-${index}`}
              onPhaseUpdated={(phaseId) =>
                setFocusTarget({ type: "phase", id: phaseId })
              }
              onTaskCreated={(taskId) =>
                setFocusTarget({ type: "task", id: taskId })
              }
              onTaskUpdated={(taskId) =>
                setFocusTarget({ type: "task", id: taskId })
              }
            />
          </div>
        )}
      </DataState>

      <div className={styles.tocAction}>
        <TableOfContents
          entries={tocEntries}
          open={tocOpen}
          onOpenChange={setTocOpen}
          trigger={(props) => <ContentsButton active={props.active} />}
        />
      </div>

      <PhaseCreateModal
        planId={id}
        planName={plan?.name}
        planStartDate={plan?.startDate?.slice(0, 10)}
        planDueDate={plan?.dueDate?.slice(0, 10)}
        open={isCreatePhaseOpen}
        onClose={() => setIsCreatePhaseOpen(false)}
        onSuccess={(phaseId) => setFocusTarget({ type: "phase", id: phaseId })}
      />

      {plan && (
        <PlanUpdateModal
          plan={plan as PlanDetailDomain}
          open={isUpdatePlanOpen}
          onClose={handleClosePlanUpdate}
          onDirtyChange={setIsUpdatePlanDirty}
        />
      )}
    </section>
  );
}
