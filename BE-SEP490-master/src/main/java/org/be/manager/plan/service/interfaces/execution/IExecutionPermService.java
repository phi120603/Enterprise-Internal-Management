package org.be.manager.plan.service.interfaces.execution;

import java.util.UUID;

public interface IExecutionPermService {

    void checkExecutionCreate(UUID taskId);

    /**
     * Check if execution can be created for the given task.
     * Returns false if task is completed or progress >= 100%
     */
    boolean canCreateExecution(UUID taskId);

    /**
     * Check if execution can be updated.
     * TODO: Add check for execution completion status once available
     */
    boolean canUpdateExecution(UUID executionId);
}
