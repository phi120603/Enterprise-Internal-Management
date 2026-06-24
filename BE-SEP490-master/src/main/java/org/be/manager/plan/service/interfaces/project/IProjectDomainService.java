package org.be.manager.plan.service.interfaces.project;

import org.be.manager.plan.dto.request.project.CreateProjectRequest;
import org.be.manager.plan.dto.request.project.UpdateProjectRequest;
import org.be.manager.plan.dto.response.project.ProjectDetailDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.plan.dto.response.project.ProjectTableDto;

import java.util.List;
import java.util.UUID;

public interface IProjectDomainService {

    List<ProjectTableDto> getAllProject();

    ProjectDetailDto viewDetailProject(UUID projectId);

    CreateUpdateResponse createProject(CreateProjectRequest request);

    CreateUpdateResponse updateProject(UUID projectId, UpdateProjectRequest request);
}
