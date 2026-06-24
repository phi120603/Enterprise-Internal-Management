package org.be.manager.plan.service.interfaces.project;

import org.be.manager.plan.dto.request.project.CreateProjectRequest;
import org.be.manager.plan.dto.request.project.UpdateProjectRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.plan.dto.response.project.ProjectDetailResponse;
import org.be.manager.plan.dto.response.project.ProjectTableResponse;
import org.be.manager.plan.dto.response.project.ProjectUpdateContextResponse;

import java.util.UUID;

public interface IProjectService {
    ProjectTableResponse getAllProject();

    ProjectDetailResponse viewDetailProject(UUID projectId);

    Void getProjectCreateContext();

    ProjectUpdateContextResponse getProjectUpdateContext(UUID projectId);

    CreateUpdateResponse createProject(CreateProjectRequest request);

    CreateUpdateResponse updateProject(UUID projectId, UpdateProjectRequest request);
}
