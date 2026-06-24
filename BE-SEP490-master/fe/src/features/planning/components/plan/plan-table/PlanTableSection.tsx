import { useState } from "react";
import {
  type PlanExportDomain,
  type PlanTableUi,
  planExcelExportConfig,
} from "../../../entities/plan";
import { PlanTable } from "./PlanTable";
import { PlanCardList } from "../plan-card-list";
import { ExcelExportButton } from "@/components/composite/excel";
import { Card } from "@/components/ui/card";
import { useIconButton, usePlanListCardView } from "@/hooks/ui";
import { translateKey } from "@/lib";
import { LOCALE_KEYS } from "@/locales";
import {
  Button,
  BUTTON_VARIANTS,
  BUTTON_RADIUS,
} from "@/components/composite/button";
import { Icon, ICON_KEYS } from "@/components/ui/icon";
import styles from "./PlanTableSection.module.css";

const PLAN = LOCALE_KEYS.planning.plan;

type PlanTableSectionProps = {
  title: string;
  plans: PlanTableUi[];
  onViewDetail?: (id: string) => void;
  viewDetailDisabled?: boolean;
  onAdd?: () => void;
  addDisabled?: boolean;
};

function mapPlanUiToExport(plan: PlanTableUi): PlanExportDomain {
  return {
    id: plan.id,
    name: plan.name,
    startDate: plan.startDate,
    dueDate: plan.dueDate,
    target: Number(plan.target) || 0,
    fullName: plan.fullName,
    description: plan.description,
  };
}

export function PlanTableSection({
  title,
  plans,
  onViewDetail,
  viewDetailDisabled = false,
  onAdd,
  addDisabled = false,
}: PlanTableSectionProps) {
  const [, setExportError] = useState<string | undefined>();
  const showIconButton = useIconButton();
  const showCardView = usePlanListCardView();

  function handleGetExportData() {
    if (plans.length === 0) return undefined;
    return plans.map(mapPlanUiToExport);
  }

  const exportButton = (
    <ExcelExportButton<PlanExportDomain>
      getData={handleGetExportData}
      config={planExcelExportConfig}
      iconOnly={showIconButton}
      onError={(err) =>
        setExportError(err ? translateKey(PLAN.errors.exportFailed) : undefined)
      }
    />
  );

  const addButton = onAdd ? (
    <Button
      variant={BUTTON_VARIANTS.primaryGradient}
      radius={BUTTON_RADIUS.full}
      icon={showIconButton}
      title={showIconButton ? translateKey(PLAN.pages.create) : undefined}
      onClick={onAdd}
      disabled={addDisabled}
    >
      <Icon name={ICON_KEYS.add} className={styles.buttonIcon} />
      {!showIconButton && translateKey(PLAN.pages.create)}
    </Button>
  ) : null;

  return (
    <Card title={title}>
      {!showIconButton && (
        <div className={styles.header}>
          <div className={styles.secondaryActions}>{exportButton}</div>
          <div className={styles.controlActions}>
            {addButton && (
              <div className={styles.createAction}>{addButton}</div>
            )}
          </div>
        </div>
      )}

      {showIconButton && (
        <div className={styles.xsActionRow}>
          <div className={styles.xsActionsLeft}>{exportButton}</div>
          <div className={styles.xsActionsRight}>{addButton}</div>
        </div>
      )}

      <div className={styles.tableWrapper}>
        {showCardView ? (
          <PlanCardList
            data={plans}
            loading={false}
            onViewDetail={onViewDetail}
            viewDetailDisabled={viewDetailDisabled}
          />
        ) : (
          <PlanTable
            data={plans}
            onViewDetail={onViewDetail}
            viewDetailDisabled={viewDetailDisabled}
          />
        )}
      </div>
    </Card>
  );
}
