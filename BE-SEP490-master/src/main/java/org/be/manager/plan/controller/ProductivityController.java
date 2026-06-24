package org.be.manager.plan.controller;

import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.plan.dto.request.productivity.UpdateProductivityRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.plan.service.interfaces.productivity.IProductivityService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Plan.PLAN)
@RequiredArgsConstructor
public class ProductivityController {

    private final IProductivityService productivityService;

    @PutMapping(ApiConstant.Plan.PRODUCTIVITY_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateProductivity(
            @PathVariable UUID id,
            @RequestBody UpdateProductivityRequest projectRequest) {
        return ResponseEntity.ok(BaseResponse.success(productivityService.updateProductivity(id, projectRequest)));
    }
}
