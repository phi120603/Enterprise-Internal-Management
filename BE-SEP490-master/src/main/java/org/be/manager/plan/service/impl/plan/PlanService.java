package org.be.manager.plan.service.impl.plan;

import lombok.RequiredArgsConstructor;
import org.be.manager.enums.PlanType;
import org.be.manager.plan.dto.request.plan.CreatePlanRequest;
import org.be.manager.plan.dto.request.plan.UpdatePlanRequest;
import org.be.manager.plan.dto.response.plan.PlanDetailResponse;
import org.be.manager.plan.dto.response.plan.PlanDetailDto;
import org.be.manager.plan.dto.response.plan.PlanTableResponse;
import org.be.manager.plan.dto.response.plan.PlanCreateContextResponse;
import org.be.manager.rad.dto.response.MaterialPlanResponse;
import org.be.manager.plan.service.interfaces.plan.IPlanDomainService;
import org.be.manager.plan.service.interfaces.plan.IPlanPermService;
import org.be.manager.plan.service.interfaces.plan.IPlanService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PlanService implements IPlanService {

    @Autowired
    private final IPlanDomainService planDomainService;

    @Autowired
    private final IPlanPermService planPermService;

    @Override
    public PlanTableResponse allPlan() {
        return new PlanTableResponse(
                planDomainService.allPlan()
        );
    }

    @Override
    public PlanDetailResponse getPlanDetail(UUID planId) {
        planPermService.checkPlanDetailView(planId);
        return new PlanDetailResponse(
                planDomainService.getPlanDetail(planId),
                planPermService.buildPlanDetailPerms(planId)
        );
    }

    @Override
    public PlanCreateContextResponse getCreatePlanContext(UUID projectId, PlanType planType) {
        planPermService.checkPlanCreateContext(planType);
        PlanDetailDto designPlan = null;
        if (planType == PlanType.PRODUCTION) {
            designPlan = planDomainService.getFirstDoneDesignPlanDetailByProject(projectId);
        }
        return new PlanCreateContextResponse(designPlan);
    }

    @Override
    public CreateUpdateResponse createPlan(CreatePlanRequest request) {
        planPermService.checkDesignPlanCreate(request.getProjectId());
        return planDomainService.createPlan(request);
    }

    @Override
    public CreateUpdateResponse createProductionPlan(CreatePlanRequest request) {
        return planDomainService.createProductionPlan(
                request,
                planPermService.validateProductionPlanCreate(request.getProjectId(), request.getDesignPlanId())
        );
    }

    @Override
    public CreateUpdateResponse updatePlan(UUID planId, UpdatePlanRequest request) {
        planPermService.checkPlanUpdate(planId);
        return planDomainService.updatePlan(planId, request);
    }

    @Override
    public List<MaterialPlanResponse> calculateMaterial(UUID planId, double wasteRate) {
        planPermService.checkPlanDetailView(planId);
        return planDomainService.calculateMaterial(planId, wasteRate);
    }
}
