package org.be.manager.plan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.user.UserTableDto;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.plan.dto.request.task.CreatePlanTaskRequest;
import org.be.manager.plan.dto.request.task.UpdatePlanTaskRequest;
import org.be.manager.plan.service.interfaces.task.ITaskService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Plan.PLAN)
@RequiredArgsConstructor
public class TaskController {

    private final ITaskService taskService;

    @GetMapping(ApiConstant.Plan.TASK_ASSIGNABLE_USERS)
    public ResponseEntity<BaseResponse<List<UserTableDto>>> getAssignableUsers() {
        return ResponseEntity.ok(BaseResponse.success(taskService.getAssignableUsers()));
    }

    @PostMapping(ApiConstant.Plan.TASKS)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createTask(@Valid @RequestBody CreatePlanTaskRequest request) {
        return ResponseEntity.ok(BaseResponse.success(taskService.createTask(request)));
    }

    @PutMapping(ApiConstant.Plan.TASK_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateTask(
            @PathVariable UUID id,
            @RequestBody UpdatePlanTaskRequest taskRequest) {
        return ResponseEntity.ok(BaseResponse.success(taskService.updateTask(id, taskRequest)));
    }
}
