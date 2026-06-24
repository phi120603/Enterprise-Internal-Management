package org.be.manager.plan.service.interfaces.project;

import org.be.manager.plan.dto.response.project.ProjectDetailPerms;
import org.be.manager.plan.dto.response.project.ProjectTablePerms;

import java.util.UUID;

public interface IProjectPermService {

    void checkProjectListView();

    ProjectTablePerms buildProjectTablePerms();

    void checkProjectDetailView();

    ProjectDetailPerms buildProjectDetailPerms(UUID projectId);

    void checkProjectCreate();

    void checkProjectUpdate();
}
