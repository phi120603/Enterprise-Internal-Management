package org.be.manager.plan.service.interfaces.task;

import org.be.manager.bod.dto.response.user.UserTableDto;
import org.be.manager.plan.dto.request.task.CreatePlanTaskRequest;
import org.be.manager.plan.dto.request.task.UpdatePlanTaskRequest;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface ITaskService {

    List<UserTableDto> getAssignableUsers();

    CreateUpdateResponse createTask(CreatePlanTaskRequest request);

    CreateUpdateResponse updateTask(UUID taskId, UpdatePlanTaskRequest request);
}
