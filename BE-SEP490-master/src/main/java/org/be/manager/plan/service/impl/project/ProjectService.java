package org.be.manager.plan.service.impl.project;

import lombok.RequiredArgsConstructor;
import org.be.manager.plan.dto.request.project.CreateProjectRequest;
import org.be.manager.plan.dto.request.project.UpdateProjectRequest;
import org.be.manager.plan.dto.response.project.ProjectDetailResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.plan.dto.response.project.ProjectTableResponse;
import org.be.manager.plan.dto.response.project.ProjectUpdateContextResponse;
import org.be.manager.plan.service.interfaces.project.IProjectDomainService;
import org.be.manager.plan.service.interfaces.project.IProjectPermService;
import org.be.manager.plan.service.interfaces.project.IProjectService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjectService implements IProjectService {

    @Autowired
    private IProjectDomainService projectDomainService;

    @Autowired
    private IProjectPermService projectPermService;

    @Override
    public ProjectTableResponse getAllProject() {
        projectPermService.checkProjectListView();

        return new ProjectTableResponse(
                projectDomainService.getAllProject(),
                projectPermService.buildProjectTablePerms()
        );
    }

    @Override
    public ProjectDetailResponse viewDetailProject(UUID projectId) {
        projectPermService.checkProjectDetailView();
        return new ProjectDetailResponse(
                projectDomainService.viewDetailProject(projectId),
                projectPermService.buildProjectDetailPerms(projectId)
        );
    }

    @Override
    public Void getProjectCreateContext() {
        projectPermService.checkProjectCreate();
        return null;
    }

    @Override
    public ProjectUpdateContextResponse getProjectUpdateContext(UUID projectId) {
        projectPermService.checkProjectUpdate();
        return new ProjectUpdateContextResponse(projectDomainService.viewDetailProject(projectId));
    }

    @Override
    public CreateUpdateResponse createProject(CreateProjectRequest request) {
        projectPermService.checkProjectCreate();
        return projectDomainService.createProject(request);
    }

    @Override
    public CreateUpdateResponse updateProject(UUID projectId, UpdateProjectRequest request) {
        projectPermService.checkProjectUpdate();
        return projectDomainService.updateProject(projectId, request);
    }
}
