package org.be.manager.plan.service.impl.execution;

import lombok.RequiredArgsConstructor;
import jakarta.transaction.Transactional;
import org.be.manager.entity.PlanTask;
import org.be.manager.entity.TaskExecution;
import org.be.manager.entity.Users;
import org.be.manager.plan.dto.request.execution.CreateTaskExecutionRequest;
import org.be.manager.plan.repository.PlanTaskRepository;
import org.be.manager.plan.repository.TaskExecutionRepository;
import org.be.manager.plan.service.interfaces.execution.IExecutionDomainService;
import org.be.manager.exception.AppException;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.service.interfaces.task.ITaskDomainService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class ExecutionDomainService implements IExecutionDomainService {

    @Autowired
    private PlanTaskRepository planTaskRepository;

    @Autowired
    private TaskExecutionRepository taskExecutionRepository;

    @Autowired
    private ITaskDomainService taskDomainService;

    @Override
    @Transactional
    public CreateUpdateResponse createExecution(CreateTaskExecutionRequest req) {
        PlanTask task = planTaskRepository.findById(req.getTaskId())
                .orElseThrow(() -> new AppException(PlanErrorCode.TASK_NOT_FOUND, "Task không tồn tại"));

        validateExecutionInput(req, task);

        Users currentUser = AuthenticationUtil.getCurrentUser();
        TaskExecution ex = new TaskExecution();
        ex.setExecutionName(req.getExecutionName());
        ex.setCreatedTime(LocalDateTime.now());
        ex.setStartDate(req.getStartDate());
        ex.setDueDate(req.getDueDate());
        ex.setAssignee(currentUser);
        ex.setNote(req.getNote());
        ex.setProgress(req.getProgress());
        ex.setTask(task);

        TaskExecution saved = taskExecutionRepository.save(ex);

        task.setProgress(req.getProgress());
        taskDomainService.updateTaskStatus(task.getId());

        return new CreateUpdateResponse(saved.getId());
    }

    private void validateExecutionInput(CreateTaskExecutionRequest req, PlanTask task) {
        double currentProgress = task.getProgress() == null ? 0.0 : task.getProgress();
        double newestProgress = req.getProgress();
        if (newestProgress < currentProgress) {
            throw new AppException(PlanErrorCode.EXECUTION_PROGRESS_CANNOT_DECREASE, "Progress không được giảm");
        }
        if (newestProgress < 0 || newestProgress > 1) {
            throw new AppException(PlanErrorCode.EXECUTION_INVALID_PROGRESS_RANGE, "Progress phải trong khoảng 0 → 1");
        }
        if (currentProgress >= 1.0) {
            throw new AppException(PlanErrorCode.EXECUTION_TASK_COMPLETED, "Task đã hoàn thành, không thể cập nhật");
        }
        if (req.getStartDate().isAfter(req.getDueDate())) {
            throw new AppException(PlanErrorCode.EXECUTION_INVALID_DATE_RANGE, "Start date phải <= due date");
        }
        if (req.getStartDate().isBefore(task.getStartDate())) {
            throw new AppException(PlanErrorCode.EXECUTION_CANNOT_START_BEFORE_TASK, "Execution không được trước start của task");
        }
    }
}
