package org.be.manager.plan.service.impl.task;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.PlanPhase;
import org.be.manager.enums.PermissionKey;
import org.be.manager.enums.PhaseStatus;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.repository.PlanPhaseRepository;
import org.be.manager.plan.service.interfaces.task.ITaskPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskPermService implements ITaskPermService {

    private final PlanPhaseRepository planPhaseRepository;

    private final PermService permService;

    @Override
    public boolean canAssignAdmin() {
        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        return permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_TASK_ASSIGN_ADMIN);
    }

    @Override
    public void checkTaskCreate(UUID phaseId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_TASK_CREATE);
    }

    @Override
    public void checkTaskUpdate(UUID taskId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_TASK_UPDATE);
    }

    @Override
    public boolean canCreateTask(UUID phaseId) {
        PlanPhase phase = planPhaseRepository.findById(phaseId)
                .orElse(null);
        if (phase == null) {
            return false;
        }

        // Phase cannot be completed
        PhaseStatus status = phase.getPhaseStatus();
        if (status == PhaseStatus.DONE) {
            return false;
        }

        return true;
    }

    @Override
    public boolean canUpdateTask(UUID taskId) {
        // TODO: Add check if task is completed or in final state
        // Once we have proper task state validation, implement this check
        return true;
    }
}
