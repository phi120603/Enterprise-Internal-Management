package org.be.manager.plan.service.interfaces.task;

import org.be.manager.entity.PlanTask;
import org.be.manager.enums.TaskStatus;
import org.be.manager.plan.dto.request.task.CreatePlanTaskRequest;
import org.be.manager.plan.dto.request.task.UpdatePlanTaskRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface ITaskDomainService {

    CreateUpdateResponse createTask(CreatePlanTaskRequest request);

    CreateUpdateResponse updateTask(UUID taskId, UpdatePlanTaskRequest request);

    void updateTaskStatus(UUID taskId);

    TaskStatus calculateTaskStatus(PlanTask task);
}
