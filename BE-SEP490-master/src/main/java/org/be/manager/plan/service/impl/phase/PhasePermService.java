package org.be.manager.plan.service.impl.phase;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.Plan;
import org.be.manager.entity.PlanPhase;
import org.be.manager.enums.PermissionKey;
import org.be.manager.enums.PhaseStatus;
import org.be.manager.enums.PlanStatus;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.dto.response.phase.PhaseDetailPerms;
import org.be.manager.plan.repository.PlanPhaseRepository;
import org.be.manager.plan.repository.PlanRepository;
import org.be.manager.plan.service.interfaces.phase.IPhasePermService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PhasePermService implements IPhasePermService {

    private final PlanRepository planRepository;

    private final PlanPhaseRepository planPhaseRepository;

    private final PermService permService;

    @Override
    public void checkPhaseView(UUID phaseId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PHASE_DETAIL_VIEW);
    }

    @Override
    public void checkPhaseCreate(UUID planId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PHASE_DETAIL_VIEW);
    }

    @Override
    public void checkPhaseUpdate(UUID phaseId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_PHASE_DETAIL_VIEW);
    }

    @Override
    public boolean canCreatePhase(UUID planId) {
        Plan plan = planRepository.findById(planId)
                .orElse(null);
        if (plan == null) {
            return false;
        }

        // Plan cannot be completed
        PlanStatus status = plan.getPlanStatus();
        if (status == PlanStatus.DONE) {
            return false;
        }

        return true;
    }

    @Override
    public boolean canUpdatePhase(UUID phaseId) {
        // TODO: Add check if phase is completed or in final state
        return true;
    }

    @Override
    @Transactional(readOnly = true)
    public PhaseDetailPerms buildPhaseDetailPerms(UUID phaseId) {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        PlanPhase phase = planPhaseRepository.findById(phaseId).orElse(null);
        
        boolean canCreateTask = permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_CREATE)
                && phase != null && phase.getPhaseStatus() != PhaseStatus.DONE;
        
        boolean canCreateExecution = permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_EXECUTION_CREATE);
        // Note: Additional execution state check will be done at task level
        
        return new PhaseDetailPerms(
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_PHASE_UPDATE),
                canCreateTask,
                canCreateExecution,
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_DETAIL_VIEW),
            permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_UPDATE)
        );
    }
}
