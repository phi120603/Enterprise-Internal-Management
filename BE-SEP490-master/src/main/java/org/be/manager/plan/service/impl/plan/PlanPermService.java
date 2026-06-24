package org.be.manager.plan.service.impl.plan;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Plan;
import org.be.manager.entity.Project;
import org.be.manager.enums.PlanStatus;
import org.be.manager.enums.PlanType;
import org.be.manager.enums.PermissionKey;
import org.be.manager.exception.AppException;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.dto.response.plan.PlanDetailPerms;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.repository.PlanRepository;
import org.be.manager.plan.repository.ProjectRepository;
import org.be.manager.plan.service.interfaces.plan.IPlanPermService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PlanPermService implements IPlanPermService {

    private final PlanRepository planRepository;

    private final ProjectRepository projectRepository;

    private final PermService permService;

    @Override
    @Transactional(readOnly = true)
    public PlanDetailPerms buildPlanDetailPerms(UUID planId) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        Plan plan = planRepository.findById(planId).orElse(null);
        
        boolean canCreatePhase = permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PHASE_CREATE)
                && plan != null && plan.getPlanStatus() != PlanStatus.DONE;
        
        return new PlanDetailPerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PLAN_UPDATE),
                canCreatePhase,
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PHASE_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PHASE_UPDATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_CREATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_UPDATE),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PRODUCTIVITY_UPDATE),
            canViewDetailDrawing(plan),
                canCreateDrawing(plan)
        );
    }

    private boolean canViewDetailDrawing(Plan plan) {
        if (plan == null || plan.getPlanType() != PlanType.DESIGN) {
            return false;
        }

        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_RD_COLLECTION_DETAIL_VIEW);
    }

    private boolean canCreateDrawing(Plan plan) {
        if (plan == null || plan.getPlanType() != PlanType.DESIGN) {
            return false;
        }

        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_RD_COLLECTION_CREATE);
    }

    @Override
    public void checkPlanDetailView(UUID planId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PLAN_DETAIL_VIEW);
    }

    @Override
    @Transactional(readOnly = true)
    public void checkDesignPlanCreate(UUID projectId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_DESIGN_PLAN_CREATE);
        Project project = projectRepository.getProjectDetail(projectId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PROJECT_NOT_FOUND, "Không tìm thấy Project"));

        if (!canCreateDesignPlan(project)) {
            throw new AppException(PlanErrorCode.DESIGN_PLAN_ALREADY_EXISTS, "Project này đã có Design Plan");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public void checkPlanCreateContext(PlanType planType) {
        switch (planType) {
            case DESIGN:
                permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_DESIGN_PLAN_CREATE);
                break;
            case PRODUCTION:
                permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PRODUCTION_PLAN_CREATE);
                break;
            default:
                throw new AppException(PlanErrorCode.PLAN_INVALID_TYPE, "Loại plan không hợp lệ");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public Plan validateProductionPlanCreate(UUID projectId, UUID designPlanId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PRODUCTION_PLAN_CREATE);

        if (designPlanId == null) {
            throw new AppException(PlanErrorCode.DESIGN_PLAN_ID_MISSING, "Thiếu design plan ID");
        }

        Project project = projectRepository.getProjectDetail(projectId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PROJECT_NOT_FOUND, "Không tìm thấy Project"));

        if (!canCreateProductionPlan(project)) {
            throw new AppException(PlanErrorCode.PRODUCTION_PLAN_ALREADY_EXISTS, "Project này đã có Production Plan");
        }

        Plan designPlan = planRepository.findById(designPlanId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PLAN_NOT_FOUND, "Không tìm thấy DesignPlan"));

        if (designPlan.getProject() == null || !designPlan.getProject().getId().equals(projectId)) {
            throw new AppException(PlanErrorCode.DESIGN_PLAN_NOT_BELONG_TO_PROJECT, "Design Plan không thuộc Project này");
        }

        if (designPlan.getPlanType() != PlanType.DESIGN) {
            throw new AppException(PlanErrorCode.DESIGN_PLAN_INVALID, "Design Plan không hợp lệ");
        }

        if (designPlan.getPlanStatus() != PlanStatus.DONE) {
            throw new AppException(PlanErrorCode.DESIGN_PLAN_NOT_DONE, "Design Plan phải được hoàn thành trước");
        }

        return designPlan;
    }

    public static boolean canCreateDesignPlan(Project project) {
        return project != null
                && (project.getPlans() == null || project.getPlans().stream()
                .noneMatch(plan -> plan.getPlanType() == PlanType.DESIGN));
    }

    public static boolean canCreateProductionPlan(Project project) {
        if (project == null || project.getPlans() == null) {
            return false;
        }

        boolean hasProductionPlan = project.getPlans().stream()
                .anyMatch(plan -> plan.getPlanType() == PlanType.PRODUCTION);
        if (hasProductionPlan) {
            return false;
        }

        return project.getPlans().stream()
                .filter(plan -> plan.getPlanType() == PlanType.DESIGN)
                .findFirst()
                .map(designPlan -> designPlan.getPlanStatus() == PlanStatus.DONE)
                .orElse(false);
    }

    @Override
    public void checkPlanUpdate(UUID planId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PLAN_UPDATE);
    }
}
