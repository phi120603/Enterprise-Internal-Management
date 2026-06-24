package org.be.manager.plan.dto.response.project;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ProjectDetailPerms {
    private boolean canViewPlanDetail;
    private boolean canCreateDesignPlan;
    private boolean canCreateProductionPlan;
    private boolean canUpdateProject;
}
