package org.be.manager.plan.service.interfaces.plan;

import org.be.manager.entity.Plan;
import org.be.manager.enums.PlanType;
import org.be.manager.plan.dto.response.plan.PlanDetailPerms;

import java.util.UUID;

public interface IPlanPermService {

    void checkPlanDetailView(UUID planId);

    PlanDetailPerms buildPlanDetailPerms(UUID planId);

    void checkDesignPlanCreate(UUID projectId);

    void checkPlanCreateContext(PlanType planType);

    Plan validateProductionPlanCreate(UUID projectId, UUID designPlanId);

    void checkPlanUpdate(UUID planId);
}
