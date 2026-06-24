package org.be.manager.plan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.be.manager.constant.ApiConstant;
import org.be.manager.constant.BaseResponse;
import org.be.manager.plan.dto.request.project.CreateProjectRequest;
import org.be.manager.plan.dto.request.project.UpdateProjectRequest;
import org.be.manager.plan.dto.response.project.ProjectDetailResponse;
import org.be.manager.plan.dto.response.project.ProjectTableResponse;
import org.be.manager.plan.dto.response.project.ProjectUpdateContextResponse;
import org.be.manager.plan.service.interfaces.project.IProjectService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping(ApiConstant.Plan.PLAN)
@RequiredArgsConstructor
public class ProjectController {

    private final IProjectService projectService;

    @GetMapping(ApiConstant.Plan.ALL_PROJECT)
    @ResponseBody
    public ResponseEntity<BaseResponse<ProjectTableResponse>> allProject() {
        return ResponseEntity.ok(BaseResponse.success(projectService.getAllProject()));
    }

    @GetMapping(ApiConstant.Plan.PROJECT_BY_ID)
    @ResponseBody
    public ResponseEntity<BaseResponse<ProjectDetailResponse>> getProjectDetail(@PathVariable UUID projectId) {
        return ResponseEntity.ok(BaseResponse.success(projectService.viewDetailProject(projectId)));
    }

    @PostMapping(ApiConstant.Plan.CREATE_PROJECT)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> createProject(@Valid @RequestBody CreateProjectRequest request) {
        return ResponseEntity.ok(BaseResponse.success(projectService.createProject(request)));
    }

    @GetMapping(ApiConstant.Plan.CREATE_PROJECT)
    public ResponseEntity<BaseResponse<Void>> getProjectCreateContext() {
        return ResponseEntity.ok(BaseResponse.success(projectService.getProjectCreateContext()));
    }

    @GetMapping(ApiConstant.Plan.PROJECT_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<ProjectUpdateContextResponse>> getProjectUpdateContext(@PathVariable UUID id) {
        return ResponseEntity.ok(BaseResponse.success(projectService.getProjectUpdateContext(id)));
    }

    @PutMapping(ApiConstant.Plan.PROJECT_UPDATE_BY_ID)
    public ResponseEntity<BaseResponse<CreateUpdateResponse>> updateProject(
            @PathVariable UUID id,
            @RequestBody UpdateProjectRequest projectRequest) {
        return ResponseEntity.ok(BaseResponse.success(projectService.updateProject(id, projectRequest)));
    }
}
