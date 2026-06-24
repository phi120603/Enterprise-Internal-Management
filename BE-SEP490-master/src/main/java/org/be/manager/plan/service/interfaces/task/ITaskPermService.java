package org.be.manager.plan.service.interfaces.task;

import java.util.UUID;

public interface ITaskPermService {

    boolean canAssignAdmin();

    void checkTaskCreate(UUID phaseId);

    void checkTaskUpdate(UUID taskId);

    /**
     * Check if task can be created in the given phase.
     * Returns false if phase is completed/done
     */
    boolean canCreateTask(UUID phaseId);

    /**
     * Check if task can be updated.
     * TODO: Add check for task completion status once fully implemented
     */
    boolean canUpdateTask(UUID taskId);
}
