package org.be.manager.plan.service.impl.task;

import lombok.RequiredArgsConstructor;
import org.be.manager.bod.dto.response.user.UserTableDto;
import org.be.manager.bod.service.interfaces.user.IManagerUserDomainService;
import org.be.manager.enums.UserStatus;
import org.be.manager.plan.dto.request.task.CreatePlanTaskRequest;
import org.be.manager.plan.dto.request.task.UpdatePlanTaskRequest;
import org.be.manager.plan.service.interfaces.task.ITaskDomainService;
import org.be.manager.plan.service.interfaces.task.ITaskPermService;
import org.be.manager.plan.service.interfaces.task.ITaskService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskService implements ITaskService {

    @Autowired
    private final ITaskDomainService taskDomainService;

    @Autowired
    private final ITaskPermService taskPermService;

    @Autowired
    private final IManagerUserDomainService managerUserDomainService;

    @Override
    public List<UserTableDto> getAssignableUsers() {
        boolean canAssignAdmin = taskPermService.canAssignAdmin();
        return managerUserDomainService.getAllUser().stream()
                .filter(user -> user.getUserStatus() == UserStatus.ACTIVE)
                .filter(user -> canAssignAdmin || user.getRoleCode() != org.be.manager.enums.CodeRole.ROLE_ADMIN)
                .toList();
    }

    @Override
    public CreateUpdateResponse createTask(CreatePlanTaskRequest request) {
        taskPermService.checkTaskCreate(request.getPhaseId());
        return taskDomainService.createTask(request);
    }

    @Override
    public CreateUpdateResponse updateTask(UUID taskId, UpdatePlanTaskRequest request) {
        taskPermService.checkTaskUpdate(taskId);
        return taskDomainService.updateTask(taskId, request);
    }
}
