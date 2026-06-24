package org.be.manager.plan.dto.response.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanDetailPerms {
    private boolean canUpdatePlan;

    private boolean canCreatePhase;
    private boolean canViewPhaseDetail;
    private boolean canUpdatePhase;

    private boolean canCreateTask;
    private boolean canViewTaskDetail;
    private boolean canUpdateTask;

    private boolean canUpdateProductivity;

    private boolean canViewDrawingDetail;
    private boolean canCreateDrawing;
}
