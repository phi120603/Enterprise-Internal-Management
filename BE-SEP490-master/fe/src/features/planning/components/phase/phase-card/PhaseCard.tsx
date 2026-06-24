import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { DetailGrid, DetailField } from "@/components/composite/detail";
import { Accordion } from "@/components/composite/accordion";
import { Text } from "@/components/typography/text";
import { useExpandedPhases } from "@/features/planning/hooks/phase";
import { getPhaseStatusTone } from "@/features/planning/utils";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import { type PhaseTableUi } from "@/features/planning/entities/phase";
import { type PlanUiType } from "@/features/planning/entities/plan";
import { PhaseDetail } from "./phase-detail";
import styles from "./PhaseCard.module.css";

type Props = {
  phases: PhaseTableUi[];
  planType: PlanUiType;
  canViewPhaseDetail?: boolean;
  canUpdatePhase?: boolean;
  canCreateTask?: boolean;
  canViewTaskDetail?: boolean;
  canUpdateTask?: boolean;
  canUpdateProductivity?: boolean;
  planName?: string;
  planStartDate?: string;
  planDueDate?: string;
  getPhaseId?: (index: number) => string;
  onPhaseUpdated?: (phaseId: string) => void;
  onTaskCreated?: (taskId: string) => void;
  onTaskUpdated?: (taskId: string) => void;
};

const PHASE = LOCALE_KEYS.planning.phase;

const DETAIL_ITEM_ID = "detail";

export function PhaseCard({
  phases,
  planType,
  canViewPhaseDetail = true,
  canUpdatePhase = true,
  canCreateTask = true,
  canViewTaskDetail = true,
  canUpdateTask = true,
  canUpdateProductivity = true,
  planName,
  planStartDate,
  planDueDate,
  getPhaseId,
  onPhaseUpdated,
  onTaskCreated,
  onTaskUpdated,
}: Props) {
  const phaseIds = useMemo(() => phases.map((p) => p.id), [phases]);
  const { expandedPhases, togglePhase } = useExpandedPhases(phaseIds);

  return (
    <div className={styles.list}>
      {phases.map((phase, index) => {
        const isExpanded = expandedPhases.includes(phase.id);

        return (
          <Card
            key={phase.id}
            id={getPhaseId?.(index)}
            tabIndex={-1}
            data-phase-id={phase.id}
            title={`${translateKey(PHASE.labels.cardTitle)} ${index + 1}: ${phase.name}`}
          >
            <div className={styles.cardContent}>
              <DetailGrid>
                <DetailField
                  label={translateKey(PHASE.labels.createdTime)}
                  value={phase.createdTime}
                  span={2}
                />
                <DetailField
                  label={translateKey(PHASE.labels.status)}
                  value={
                    <Text tone={getPhaseStatusTone(phase.status)}>
                      {phase.status}
                    </Text>
                  }
                />
                <DetailField
                  label={translateKey(PHASE.labels.taskCount)}
                  value={phase.taskCount}
                />
              </DetailGrid>

              <Accordion
                disabled={!canViewPhaseDetail}
                openItems={isExpanded ? [DETAIL_ITEM_ID] : []}
                onOpenChange={() => togglePhase(phase.id)}
              >
                <Accordion.Item id={DETAIL_ITEM_ID}>
                  <Accordion.Trigger id={DETAIL_ITEM_ID}>
                    {translateKey(PHASE.actions.viewDetail)}
                  </Accordion.Trigger>
                  <Accordion.Content id={DETAIL_ITEM_ID}>
                    {isExpanded && (
                      <PhaseDetail
                        phaseId={phase.id}
                        planType={planType}
                        canUpdatePhase={canUpdatePhase}
                        canCreateTask={canCreateTask}
                        canViewTaskDetail={canViewTaskDetail}
                        canUpdateTask={canUpdateTask}
                        canUpdateProductivity={canUpdateProductivity}
                        planName={planName}
                        planStartDate={planStartDate}
                        planDueDate={planDueDate}
                        onPhaseUpdated={onPhaseUpdated}
                        onTaskCreated={onTaskCreated}
                        onTaskUpdated={onTaskUpdated}
                      />
                    )}
                  </Accordion.Content>
                </Accordion.Item>
              </Accordion>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
