package org.be.manager.plan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.enums.PlanType;
import org.be.manager.exception.AppException;
import org.be.manager.plan.dto.request.plan.CreatePlanRequest;
import org.be.manager.plan.dto.request.plan.UpdatePlanRequest;
import org.be.manager.plan.dto.response.plan.PlanDetailResponse;
import org.be.manager.plan.dto.response.plan.PlanTableResponse;
import org.be.manager.plan.dto.response.plan.PlanCreateContextResponse;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.service.interfaces.plan.IPlanService;
import org.be.manager.rad.dto.response.MaterialPlanResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Plan.PLAN)
@RequiredArgsConstructor
public class PlanController {

    private final IPlanService planService;

    @GetMapping(ApiConstant.Plan.ALL_PLAN)
    @ResponseBody
    public ResponseEntity<BaseResponse<PlanTableResponse>> allPlan() {
        return ResponseEntity.ok(BaseResponse.success(planService.allPlan()));
    }

    @GetMapping(ApiConstant.Plan.PLAN_DETAIL)
    public ResponseEntity<BaseResponse<PlanDetailResponse>> getPlanDetail(@PathVariable UUID planId) {
        return ResponseEntity.ok(BaseResponse.success(planService.getPlanDetail(planId)));
    }

    @PostMapping(ApiConstant.Plan.CREATE_PLAN)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createPlan(@Valid @RequestBody CreatePlanRequest request) {
        if (request.getPlanType() == null) {
            throw new AppException(PlanErrorCode.PLAN_INVALID_TYPE, "Loại plan không hợp lệ");
        }
        switch (request.getPlanType()) {
            case DESIGN:
                return ResponseEntity.ok(BaseResponse.success(planService.createPlan(request)));
            case PRODUCTION:
                return ResponseEntity.ok(BaseResponse.success(planService.createProductionPlan(request)));
            default:
                throw new AppException(PlanErrorCode.PLAN_INVALID_TYPE, "Loại plan không hợp lệ");
        }
    }

    @GetMapping(ApiConstant.Plan.CREATE_PLAN)
    public ResponseEntity<BaseResponse<PlanCreateContextResponse>> getCreatePlanContext(
            @RequestParam UUID projectId,
            @RequestParam PlanType planType) {
        return ResponseEntity.ok(BaseResponse.success(planService.getCreatePlanContext(projectId, planType)));
    }

    @PutMapping(ApiConstant.Plan.PLAN_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updatePlan(
            @PathVariable UUID id,
            @RequestBody UpdatePlanRequest planRequest) {
        return ResponseEntity.ok(BaseResponse.success(planService.updatePlan(id, planRequest)));
    }

    @GetMapping(ApiConstant.Plan.PLAN_MATERIALS)
    public ResponseEntity<BaseResponse<List<MaterialPlanResponse>>> calculateMaterial(
            @PathVariable UUID planId,
            @RequestParam(defaultValue = "0") double wasteRate) {
        return ResponseEntity.ok(BaseResponse.success(planService.calculateMaterial(planId, wasteRate)));
    }
}
