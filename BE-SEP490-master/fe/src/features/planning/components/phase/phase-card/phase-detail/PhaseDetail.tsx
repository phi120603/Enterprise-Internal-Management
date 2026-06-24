import { usePhaseDetail } from "@/features/planning/hooks/phase";
import {
  mapPhaseDetailDomainToUi,
  type PhaseDetailDomain,
} from "@/features/planning/entities/phase";
import { mapPhaseDetailError } from "@/features/planning/utils";
import { useMemo, useState } from "react";
import { DataState } from "@/components/states/DataState";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { TaskCardListSection } from "@/features/planning/components/task";
import { Divider } from "@/components/ui/divider";
import { Text, TEXT_TONES } from "@/components/typography/text";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type PlanUiType } from "@/features/planning/entities/plan";
import {
  getPhaseDueDateTone,
  getPhaseStartDateTone,
} from "@/features/planning/utils";
import {
  Button,
  BUTTON_RADIUS,
  BUTTON_VARIANTS,
} from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import { useNavigationBlocker } from "@/hooks/ui";
import { useBreakpoint } from "@/hooks/ui/breakpoint";
import { PhaseUpdateModal } from "@/features/planning/components/phase";
import { MetricRow } from "@/features/planning/components/metric-row";
import styles from "./PhaseDetail.module.css";

type Props = {
  phaseId: string;
  planType: PlanUiType;
  canUpdatePhase?: boolean;
  canCreateTask?: boolean;
  canViewTaskDetail?: boolean;
  canUpdateTask?: boolean;
  canUpdateProductivity?: boolean;
  planName?: string;
  planStartDate?: string;
  planDueDate?: string;
  onPhaseUpdated?: (phaseId: string) => void;
  onTaskCreated?: (taskId: string) => void;
  onTaskUpdated?: (taskId: string) => void;
};

const CK = LOCALE_KEYS.common;
const PHASE = LOCALE_KEYS.planning.phase;
const TASK = LOCALE_KEYS.planning.task;

export function PhaseDetail({
  phaseId,
  planType,
  canUpdatePhase = true,
  canCreateTask = true,
  canViewTaskDetail = true,
  canUpdateTask = true,
  canUpdateProductivity = true,
  planName,
  planStartDate,
  planDueDate,
  onPhaseUpdated,
  onTaskCreated,
  onTaskUpdated,
}: Props) {
  const { response, loading, error } = usePhaseDetail({ id: phaseId });
  const phase = response?.phase ?? null;
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isUpdateDirty, setIsUpdateDirty] = useState(false);
  const errorMessage = error ? mapPhaseDetailError(error) : undefined;
  const phaseUi = useMemo(
    () => (phase ? mapPhaseDetailDomainToUi(phase) : undefined),
    [phase],
  );
  const showIconButton = useBreakpoint("xs");

  useNavigationBlocker({
    when: () => isUpdateOpen && isUpdateDirty,
  });

  if (loading) return <div>{translateKey(CK.loading)}</div>;

  const updatePhaseButton = phase ? (
    <Button
      variant={BUTTON_VARIANTS.primaryGradient}
      radius={BUTTON_RADIUS.full}
      icon={showIconButton}
      title={showIconButton ? translateKey(PHASE.pages.update) : undefined}
      onClick={() => setIsUpdateOpen(true)}
      disabled={!canUpdatePhase}
    >
      <Icon name={ICON_KEYS.edit} className={styles.buttonIcon} />
      {!showIconButton && translateKey(PHASE.pages.update)}
    </Button>
  ) : null;

  return (
    <DataState
      loading={loading}
      error={!!error}
      errorMessage={errorMessage}
      isEmpty={!phase}
      emptyMessage={translateKey(PHASE.errors.notFound)}
    >
      <div className={styles.container}>
        {updatePhaseButton && (
          <div className={styles.updateButtonRow}>{updatePhaseButton}</div>
        )}
        <DetailGrid>
          <DetailField
            label={translateKey(PHASE.labels.startDate)}
            value={
              <Text
                tone={getPhaseStartDateTone(
                  phaseUi!.startDate,
                  phaseUi!.status,
                )}
              >
                {phaseUi!.startDate}
              </Text>
            }
          />
          <DetailField
            label={translateKey(PHASE.labels.dueDate)}
            value={
              <Text
                tone={getPhaseDueDateTone(phaseUi!.dueDate, phaseUi!.status)}
              >
                {phaseUi!.dueDate}
              </Text>
            }
          />
        </DetailGrid>

        <MetricRow
          items={[
            {
              label: translateKey(PHASE.labels.progress),
              value: phaseUi!.progress,
              tone:
                Number.parseFloat(phaseUi!.progress) >= 100
                  ? TEXT_TONES.success
                  : TEXT_TONES.warning,
              progressPercent: Number.parseFloat(phaseUi!.progress),
            },
          ]}
        />

        <Divider />
        <TaskCardListSection
          phaseId={phaseId}
          phaseName={phaseUi!.name}
          phaseStartDate={phase?.startDate?.slice(0, 10)}
          phaseDueDate={phase?.dueDate?.slice(0, 10)}
          title={translateKey(TASK.pages.list)}
          tasks={phaseUi!.tasks}
          planType={planType}
          canManage={canCreateTask}
          canViewTaskDetail={canViewTaskDetail}
          canUpdateTask={canUpdateTask}
          canUpdateProductivity={canUpdateProductivity}
          onTaskCreated={onTaskCreated}
          onTaskUpdated={onTaskUpdated}
        />

        {phase && (
          <PhaseUpdateModal
            phase={phase as PhaseDetailDomain}
            planName={planName}
            planStartDate={planStartDate}
            planDueDate={planDueDate}
            open={isUpdateOpen}
            onClose={() => {
              setIsUpdateDirty(false);
              setIsUpdateOpen(false);
            }}
            onDirtyChange={setIsUpdateDirty}
            onSuccess={onPhaseUpdated}
          />
        )}
      </div>
    </DataState>
  );
}
