package org.be.manager.plan.service.interfaces.plan;

import org.be.manager.plan.dto.request.plan.CreatePlanRequest;
import org.be.manager.plan.dto.request.plan.UpdatePlanRequest;
import org.be.manager.plan.dto.response.plan.PlanDetailDto;
import org.be.manager.plan.dto.response.plan.PlanTableDto;
import org.be.manager.plan.dto.response.plan.PlanSummaryDto;
import org.be.manager.rad.dto.response.MaterialPlanResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IPlanDomainService {

    List<PlanTableDto> allPlan();

    List<PlanSummaryDto> getDesignPlansForCollectionCreate();

    PlanSummaryDto getFirstDoneDesignPlanByProject(UUID projectId);

    PlanDetailDto getFirstDoneDesignPlanDetailByProject(UUID projectId);

    PlanDetailDto getPlanDetail(UUID planId);

    CreateUpdateResponse createPlan(CreatePlanRequest createPlanRequest);

    CreateUpdateResponse updatePlan(UUID planId, UpdatePlanRequest req);

    CreateUpdateResponse createProductionPlan(CreatePlanRequest createPlanRequest, org.be.manager.entity.Plan designPlan);

    void updatePlanProgressAndStatus(UUID planId);

    List<MaterialPlanResponse> calculateMaterial(UUID planId, double wasteRate);
}
