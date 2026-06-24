package org.be.manager.plan.service.impl.execution;

import lombok.RequiredArgsConstructor;
import org.be.manager.entity.PlanTask;
import org.be.manager.enums.PermissionKey;
import org.be.manager.enums.TaskStatus;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.repository.PlanTaskRepository;
import org.be.manager.plan.service.interfaces.execution.IExecutionPermService;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ExecutionPermService implements IExecutionPermService {

    private final PlanTaskRepository planTaskRepository;

    private final PermService permService;

    @Override
    public void checkExecutionCreate(UUID taskId) {
        permService.requireCurrentUserPermission(PermissionKey.PERM_PLANNING_EXECUTION_CREATE);
    }

    @Override
    public boolean canCreateExecution(UUID taskId) {
        PlanTask task = planTaskRepository.findById(taskId)
                .orElse(null);
        if (task == null) {
            return false;
        }

        // Task cannot be completed or completed late
        TaskStatus status = task.getTaskStatus();
        if (status == TaskStatus.DONE || status == TaskStatus.DONE_LATE) {
            return false;
        }

        // Task progress cannot be >= 1.0 (100% complete)
        Double progress = task.getProgress();
        if (progress != null && progress >= 1.0) {
            return false;
        }

        return true;
    }

    @Override
    public boolean canUpdateExecution(UUID executionId) {
        // TODO: Add check if execution is already completed
        // Once we have TaskExecution status field, implement this check
        return true;
    }
}
