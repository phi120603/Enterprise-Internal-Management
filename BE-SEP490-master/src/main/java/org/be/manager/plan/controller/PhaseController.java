package org.be.manager.plan.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.plan.dto.request.phase.CreatePlanPhaseRequest;
import org.be.manager.plan.dto.request.phase.UpdatePlanPhaseRequest;
import org.be.manager.plan.dto.response.phase.PhaseDetailResponse;
import org.be.manager.plan.dto.response.phase.PhaseTableResponse;
import org.be.manager.plan.service.interfaces.phase.IPhaseService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Plan.PLAN)
@RequiredArgsConstructor
public class PhaseController {

    private final IPhaseService phaseService;

    @PostMapping(ApiConstant.Plan.PHASES)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createPhase(@RequestBody CreatePlanPhaseRequest request) {
        return ResponseEntity.ok(BaseResponse.success(phaseService.createPhase(request)));
    }

    @PutMapping(ApiConstant.Plan.PHASE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updatePhase(
            @PathVariable UUID id,
            @RequestBody UpdatePlanPhaseRequest phaseRequest) {
        return ResponseEntity.ok(BaseResponse.success(phaseService.updatePhase(id, phaseRequest)));
    }

    @GetMapping(ApiConstant.Plan.PLAN_PHASES)
    public ResponseEntity<BaseResponse<PhaseTableResponse>> getPhasesByPlan(@PathVariable UUID planId) {
        return ResponseEntity.ok(BaseResponse.success(phaseService.getPhasesByPlan(planId)));
    }

    @GetMapping(ApiConstant.Plan.PHASE_DETAIL)
    public ResponseEntity<BaseResponse<PhaseDetailResponse>> getPhaseDetail(@PathVariable UUID phaseId) {
        return ResponseEntity.ok(BaseResponse.success(phaseService.getPhaseDetail(phaseId)));
    }
}
