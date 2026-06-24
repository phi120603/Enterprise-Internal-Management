package org.be.manager.plan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.plan.dto.request.execution.CreateTaskExecutionRequest;
import org.be.manager.plan.service.interfaces.execution.IExecutionService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiConstant.Plan.PLAN)
@RequiredArgsConstructor
public class ExecutionController {

    private final IExecutionService executionService;

    @PostMapping(ApiConstant.Plan.EXECUTIONS)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createExecution(@Valid @RequestBody CreateTaskExecutionRequest request) {
        return ResponseEntity.ok(BaseResponse.success(executionService.createExecution(request)));
    }
}
