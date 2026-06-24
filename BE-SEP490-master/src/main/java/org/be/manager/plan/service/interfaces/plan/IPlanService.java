package org.be.manager.plan.service.interfaces.plan;

import org.be.manager.plan.dto.request.plan.CreatePlanRequest;
import org.be.manager.plan.dto.request.plan.UpdatePlanRequest;
import org.be.manager.plan.dto.response.plan.PlanDetailResponse;
import org.be.manager.plan.dto.response.plan.PlanTableResponse;
import org.be.manager.plan.dto.response.plan.PlanCreateContextResponse;
import org.be.manager.rad.dto.response.MaterialPlanResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.enums.PlanType;

import java.util.List;
import java.util.UUID;

public interface IPlanService {

    PlanTableResponse allPlan();

    PlanDetailResponse getPlanDetail(UUID planId);

    PlanCreateContextResponse getCreatePlanContext(UUID projectId, PlanType planType);

    CreateUpdateResponse createPlan(CreatePlanRequest request);

    CreateUpdateResponse createProductionPlan(CreatePlanRequest request);

    CreateUpdateResponse updatePlan(UUID planId, UpdatePlanRequest request);

    List<MaterialPlanResponse> calculateMaterial(UUID planId, double wasteRate);
}
