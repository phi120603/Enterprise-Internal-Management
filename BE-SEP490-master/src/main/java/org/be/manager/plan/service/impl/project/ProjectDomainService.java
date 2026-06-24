package org.be.manager.plan.service.impl.project;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.entity.*;
import org.be.manager.plan.dto.request.project.CreateProjectRequest;
import org.be.manager.plan.dto.request.project.UpdateProjectRequest;
import org.be.manager.plan.dto.response.plan.PlanProjectResponse;
import org.be.manager.plan.dto.response.plan.PlanTableDto;
import org.be.manager.plan.dto.response.project.ProjectDetailDto;
import org.be.manager.plan.dto.response.project.ProjectTableDto;
import org.be.manager.plan.repository.ProjectRepository;
import org.be.manager.exception.AppException;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.service.interfaces.project.IProjectDomainService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjectDomainService implements IProjectDomainService {

    @Autowired
    private final ProjectRepository projectRepository;

    @Transactional
    @Override
    public List<ProjectTableDto> getAllProject() {
        return projectRepository.findAllFull().stream()
                .map(this::toProjectTableResponse)
                .toList();
    }

    @Transactional
    @Override
    public ProjectDetailDto viewDetailProject(UUID projectId) {
        Project project = projectRepository.getProjectDetail(projectId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PROJECT_NOT_FOUND, "Project không tồn tại"));

        return toProjectDetailResponse(project);
    }

    @Transactional
    public ProjectTableDto toProjectTableResponse(Project project) {
        ProjectTableDto response = new ProjectTableDto();

        response.setId(project.getId());
        response.setProjectName(project.getProjectName());
        response.setDescription(project.getDescription());
        response.setCreatedTime(project.getCreatedTime());

        List<Plan> plans = project.getPlans();
        response.setPlanCount(plans != null ? plans.size() : 0);

        return response;
    }

    @Transactional
    public ProjectDetailDto toProjectDetailResponse(Project project) {
        ProjectDetailDto response = new ProjectDetailDto();

        response.setId(project.getId());
        response.setProjectName(project.getProjectName());
        response.setDescription(project.getDescription());
        response.setCreatedTime(project.getCreatedTime());

        List<Plan> plans = project.getPlans();
        if (plans != null) {
            List<PlanTableDto> planResponses = plans.stream().map(plan -> {
                PlanTableDto planResponse = new PlanTableDto();

                planResponse.setId(plan.getId());
                planResponse.setPlanName(plan.getPlanName());
                planResponse.setPlanStatus(plan.getPlanStatus());
                planResponse.setPlanType(plan.getPlanType());
                planResponse.setPlanDescription(plan.getPlanDescription());
                planResponse.setCreatedTime(plan.getCreatedTime());
                planResponse.setUpdatedTime(plan.getUpdatedTime());
                planResponse.setStartDate(plan.getStartDate());
                planResponse.setDueDate(plan.getDueDate());
                planResponse.setBudget(plan.getBudget());
                planResponse.setBudget(plan.getBudget());
                planResponse.setProgress(plan.getProgress());
                planResponse.setSpi(plan.getSpi());
                planResponse.setEv(plan.getEv());
                planResponse.setPv(plan.getPv());
                planResponse.setPvAtDate(plan.getPvAtDate());

                planResponse.setDesignPlanId(plan.getDesignPlan() != null ? plan.getDesignPlan().getId() : null);

                if (plan.getUser() != null) {
                    UserResponse userResponse = new UserResponse();

                    userResponse.setUserId(plan.getUser().getId());
                    userResponse.setFullName(plan.getUser().getFullName());

                    planResponse.setCreator(userResponse);
                }

                if (plan.getProject() != null) {
                    PlanProjectResponse planProjectResponse = new PlanProjectResponse();

                    planProjectResponse.setProjectId(plan.getProject().getId());
                    planProjectResponse.setProjectName(plan.getProject().getProjectName());

                    planResponse.setProject(planProjectResponse);
                }

                return planResponse;
            }).toList();

            response.setPlans(planResponses);
        }

        return response;
    }

    @Transactional
    @Override
    public CreateUpdateResponse createProject(CreateProjectRequest dto) {
        Project project = new Project();
        project.setProjectName(dto.getProjectName());
        project.setDescription(dto.getProjectDescription());

        project.setCreatedTime(LocalDateTime.now());

        Project savedProject = projectRepository.save(project);

        return new CreateUpdateResponse(savedProject.getId());
    }

    @Transactional
    @Override
    public CreateUpdateResponse updateProject(UUID projectId, UpdateProjectRequest projectRequest) {
        Project project = projectRepository.getProjectDetail(projectId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PROJECT_NOT_FOUND, "Project không tồn tại"));

        project.setProjectName(projectRequest.getProjectName());
        project.setDescription(projectRequest.getProjectDescription());

        return new CreateUpdateResponse(project.getId());
    }
}
