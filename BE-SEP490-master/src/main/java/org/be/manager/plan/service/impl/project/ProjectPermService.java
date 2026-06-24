package org.be.manager.plan.service.impl.project;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Project;
import org.be.manager.enums.PermissionKey;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.dto.response.project.ProjectDetailPerms;
import org.be.manager.plan.dto.response.project.ProjectTablePerms;
import org.be.manager.plan.repository.ProjectRepository;
import org.be.manager.plan.service.impl.plan.PlanPermService;
import org.be.manager.plan.service.interfaces.project.IProjectPermService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProjectPermService implements IProjectPermService {

    private final ProjectRepository projectRepository;

    private final PermService permService;

    @Override
    @Transactional(readOnly = true)
    public ProjectTablePerms buildProjectTablePerms() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new ProjectTablePerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PROJECT_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PROJECT_CREATE)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectDetailPerms buildProjectDetailPerms(UUID projectId) {
        Project project = projectRepository.getProjectDetail(projectId)
            .orElseThrow(() -> new RuntimeException("Không tìm thấy Project"));
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return new ProjectDetailPerms(
                permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PLAN_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_DESIGN_PLAN_CREATE)
                && PlanPermService.canCreateDesignPlan(project),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PRODUCTION_PLAN_CREATE)
                && PlanPermService.canCreateProductionPlan(project),
                permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PROJECT_UPDATE)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public void checkProjectListView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PROJECT_LIST_VIEW);
    }

    @Override
    public void checkProjectDetailView() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PROJECT_DETAIL_VIEW);
    }

    @Override
    public void checkProjectCreate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PROJECT_CREATE);
    }

    @Override
    public void checkProjectUpdate() {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PROJECT_UPDATE);
    }
}
