package org.be.manager.plan.service.impl.task;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.be.manager.entity.PlanPhase;
import org.be.manager.entity.PlanTask;
import org.be.manager.entity.ProductivityConfig;
import org.be.manager.entity.TaskAssignee;
import org.be.manager.entity.TaskExecution;
import org.be.manager.entity.Users;
import org.be.manager.enums.TaskStatus;
import org.be.manager.enums.TaskType;
import org.be.manager.enums.UserStatus;
import org.be.manager.hod.dto.request.CreateNotificationRequest;
import org.be.manager.hod.service.impl.NotificationService;
import org.be.manager.plan.dto.request.task.CreatePlanTaskRequest;
import org.be.manager.plan.dto.request.task.UpdatePlanTaskRequest;
import org.be.manager.plan.repository.PlanPhaseRepository;
import org.be.manager.plan.repository.PlanTaskRepository;
import org.be.manager.plan.repository.TaskAssigneeRepository;
import org.be.manager.plan.service.EVMCalculating;
import org.be.manager.plan.service.interfaces.phase.IPhaseDomainService;
import org.be.manager.exception.AppException;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.service.interfaces.productivity.IProductivityDomainService;
import org.be.manager.plan.service.interfaces.task.ITaskDomainService;
import org.be.manager.security.repository.MyAppUserRepository;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TaskDomainService implements ITaskDomainService {

    @Autowired
    private final PlanPhaseRepository planPhaseRepository;

    @Autowired
    private final PlanTaskRepository planTaskRepository;

    @Autowired
    private final TaskAssigneeRepository taskAssigneeRepository;

    @Autowired
    private final MyAppUserRepository userRepository;

    @Autowired
    private final NotificationService notificationService;

    @Autowired
    private final EVMCalculating evmCalculating;

    @Autowired
    private final IPhaseDomainService phaseDomainService;

    @Autowired
    private final IProductivityDomainService productivityDomainService;

    @Override
    @Transactional
    public CreateUpdateResponse createTask(CreatePlanTaskRequest req) {
        PlanPhase phase = planPhaseRepository.findById(req.getPhaseId())
                .orElseThrow(() -> new AppException(PlanErrorCode.PHASE_NOT_FOUND, "Phase không tồn tại"));

        if (req.getStartDate().isAfter(req.getDueDate())) {
            throw new AppException(PlanErrorCode.TASK_INVALID_DATE_RANGE, "Start date phải <= end date");
        }
        if (req.getStartDate().isBefore(phase.getStartDate()) || req.getDueDate().isAfter(phase.getDueDate())) {
            throw new AppException(PlanErrorCode.TASK_OUT_OF_PHASE_RANGE, "Task phải nằm trong thời gian của phase");
        }

        PlanTask task = new PlanTask();
        TaskType taskType = req.getTaskType();

        task.setTaskName(req.getTaskName());
        task.setNote(req.getNote());
        task.setStartDate(req.getStartDate());
        task.setDueDate(req.getDueDate());
        task.setTaskType(taskType);

        task.setCreatedTime(LocalDateTime.now());
        task.setProgress(0.0);
        task.setEv(0.0);
        task.setTaskStatus(TaskStatus.NOT_STARTED);
        task.setPlanPhase(phase);

        task.setPlannedValue(null);
        task.setPlannedQuantity(null);
        task.setProductivityConfig(null);
        task.setProductivitySnapshot(null);
        task.setWorkingHoursSnapshot(null);

        PlanTask savedTask = planTaskRepository.save(task);

        switch (taskType) {
            case EFFORT: {
                Double plannedValue = req.getPlannedValue();
                if (plannedValue == null) {
                    throw new AppException(PlanErrorCode.TASK_EFFORT_MISSING_PLANNED_VALUE, "Task loại effort thiếu planned value");
                }
                if (plannedValue <= 0) {
                    throw new AppException(PlanErrorCode.TASK_PLANNED_VALUE_MUST_BE_POSITIVE, "Planned Value phải > 0");
                }
                savedTask.setPlannedValue(plannedValue);
                break;
            }
            case QUANTITY: {
                Double plannedQuantity = req.getPlannedQuantity();
                if (plannedQuantity == null) {
                    throw new AppException(PlanErrorCode.TASK_QUANTITY_MISSING_PLANNED_QUANTITY, "Task loại effort thiếu planned quantity");
                }
                if (plannedQuantity <= 0) {
                    throw new AppException(PlanErrorCode.TASK_PLANNED_QUANTITY_MUST_BE_POSITIVE, "Planned Quantity phải > 0");
                }
                savedTask.setPlannedQuantity(plannedQuantity);

                ProductivityConfig config = productivityDomainService.createProductivity(savedTask, req.getProductivityConfig());
                savedTask.setProductivityConfig(config);
                savedTask.setProductivitySnapshot(config.getProductivity());
                savedTask.setWorkingHoursSnapshot(config.getWorkingHoursPerDay());
                break;
            }
            default:
                throw new AppException(PlanErrorCode.TASK_INVALID_TYPE, "Loại task không hợp lệ");
        }

        phaseDomainService.updatePhaseProgressAndStatus(req.getPhaseId());

        List<UUID> assignees = req.getAssignees();
        Set<UUID> notifiedAssigneeIds = new HashSet<>();
        if (assignees != null) {
            for (UUID userId : assignees) {
                if (userId == null || !notifiedAssigneeIds.add(userId)) {
                    continue;
                }

                Users user = userRepository.findById(userId)
                        .orElseThrow(() -> new AppException(PlanErrorCode.TASK_USER_NOT_FOUND, "User không tồn tại"));
                if (user.getUserStatus() != UserStatus.ACTIVE) {
                    throw new AppException(PlanErrorCode.TASK_USER_INACTIVE, "User đã bị vô hiệu hóa: " + userId);
                }

                TaskAssignee taskAssignee = new TaskAssignee();
                taskAssignee.setTask(savedTask);
                taskAssignee.setAssignee(user);

                taskAssigneeRepository.save(taskAssignee);
            }

            notifyTaskCreated(savedTask, notifiedAssigneeIds);
        }

        return new CreateUpdateResponse(savedTask.getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updateTask(UUID taskId, UpdatePlanTaskRequest req) {
        PlanTask task = planTaskRepository.findById(taskId)
                .orElseThrow(() -> new AppException(PlanErrorCode.TASK_NOT_FOUND, "Task không tồn tại"));
        PlanPhase phase = task.getPlanPhase();

        if (req.getStartDate().isAfter(req.getDueDate())) {
            throw new AppException(PlanErrorCode.TASK_INVALID_DATE_RANGE, "Start date phải <= end date");
        }
        if (req.getStartDate().isBefore(phase.getStartDate()) || req.getDueDate().isAfter(phase.getDueDate())) {
            throw new AppException(PlanErrorCode.TASK_OUT_OF_PHASE_RANGE, "Task phải nằm trong thời gian của phase");
        }

        Set<UUID> previousAssigneeIds = task.getTaskAssignees() == null
                ? new HashSet<>()
                : task.getTaskAssignees().stream()
                        .map(ta -> ta.getAssignee() != null ? ta.getAssignee().getId() : null)
                        .filter(id -> id != null)
                        .collect(java.util.stream.Collectors.toSet());

        task.setTaskName(req.getTaskName());
        task.setNote(req.getNote());
        task.setStartDate(req.getStartDate());
        task.setDueDate(req.getDueDate());

        switch (task.getTaskType()) {
            case EFFORT: {
                Double plannedValue = req.getPlannedValue();
                if (plannedValue == null) {
                    throw new AppException(PlanErrorCode.TASK_EFFORT_MISSING_PLANNED_VALUE, "Task loại effort thiếu planned value");
                }
                if (plannedValue <= 0) {
                    throw new AppException(PlanErrorCode.TASK_PLANNED_VALUE_MUST_BE_POSITIVE, "Planned Value phải > 0");
                }
                task.setPlannedValue(plannedValue);
                break;
            }
            case QUANTITY: {
                Double plannedQuantity = req.getPlannedQuantity();
                if (plannedQuantity == null) {
                    throw new AppException(PlanErrorCode.TASK_QUANTITY_MISSING_PLANNED_QUANTITY, "Task loại effort thiếu planned quantity");
                }
                if (plannedQuantity <= 0) {
                    throw new AppException(PlanErrorCode.TASK_PLANNED_QUANTITY_MUST_BE_POSITIVE, "Planned Quantity phải > 0");
                }
                task.setPlannedQuantity(plannedQuantity);
                break;
            }
            default:
                throw new AppException(PlanErrorCode.TASK_INVALID_TYPE, "Loại task không hợp lệ");
        }

        if (req.getAssignees() != null) {
            Set<UUID> newAssigneeIds = new HashSet<>();
            List<TaskAssignee> taskAssignees = task.getTaskAssignees();
            taskAssignees.clear();

            for (UUID userId : req.getAssignees()) {
                if (userId == null || !newAssigneeIds.add(userId)) {
                    continue;
                }

                Users user = userRepository.findById(userId)
                        .orElseThrow(() -> new AppException(PlanErrorCode.TASK_USER_NOT_FOUND, "User không tồn tại"));
                if (user.getUserStatus() != UserStatus.ACTIVE) {
                    throw new AppException(PlanErrorCode.TASK_USER_INACTIVE, "User đã bị vô hiệu hóa: " + userId);
                }

                TaskAssignee taskAssignee = new TaskAssignee();
                taskAssignee.setTask(task);
                taskAssignee.setAssignee(user);

                taskAssignees.add(taskAssignee);
            }

            Set<UUID> addedAssigneeIds = new HashSet<>(newAssigneeIds);
            addedAssigneeIds.removeAll(previousAssigneeIds);
            notifyTaskAssignedOnUpdate(task, addedAssigneeIds);
        }

        updateTaskStatus(taskId);

        planTaskRepository.save(task);
        return new CreateUpdateResponse(task.getId());
    }

    private void notifyTaskCreated(PlanTask task, Set<UUID> assigneeIds) {
        if (assigneeIds == null || assigneeIds.isEmpty()) {
            return;
        }

        Users actor = AuthenticationUtil.getCurrentUser();
        UUID actorId = actor != null ? actor.getId() : null;
        String actorName = actor != null && actor.getFullName() != null
                ? actor.getFullName()
                : "Hệ thống";
        String planName = task.getPlanPhase() != null && task.getPlanPhase().getPlan() != null
                ? task.getPlanPhase().getPlan().getPlanName()
                : "N/A";

        for (UUID assigneeId : assigneeIds) {
            if (actorId != null && actorId.equals(assigneeId)) {
                continue;
            }
            notificationService.createNotification(
                    CreateNotificationRequest.builder()
                            .title("Bạn được giao task mới")
                            .detail(actorName + " đã giao cho bạn task: " + task.getTaskName() + " của plan: " + planName)
                            .notifyForId(assigneeId)
                            .build()
            );
        }
    }

    private void notifyTaskAssignedOnUpdate(PlanTask task, Set<UUID> addedAssigneeIds) {
        if (addedAssigneeIds == null || addedAssigneeIds.isEmpty()) {
            return;
        }

        Users actor = AuthenticationUtil.getCurrentUser();
        UUID actorId = actor != null ? actor.getId() : null;
        String actorName = actor != null && actor.getFullName() != null
                ? actor.getFullName()
                : "Hệ thống";
        String planName = task.getPlanPhase() != null && task.getPlanPhase().getPlan() != null
                ? task.getPlanPhase().getPlan().getPlanName()
                : "N/A";

        for (UUID assigneeId : addedAssigneeIds) {
            if (actorId != null && actorId.equals(assigneeId)) {
                continue;
            }
            notificationService.createNotification(
                    CreateNotificationRequest.builder()
                            .title("Bạn được thêm vào task")
                            .detail(actorName + " đã cập nhật và thêm bạn vào task: " + task.getTaskName() + " của plan: " + planName)
                            .notifyForId(assigneeId)
                            .build()
            );
        }
    }

    @Override
    @Transactional
    public void updateTaskStatus(UUID taskId) {
        PlanTask task = planTaskRepository.findById(taskId)
                .orElseThrow(() -> new AppException(PlanErrorCode.TASK_NOT_FOUND, "Task không tồn tại"));

        task.setEv(evmCalculating.calculateTaskEv(task));

        TaskStatus status = calculateTaskStatus(task);
        task.setTaskStatus(status);

        phaseDomainService.updatePhaseProgressAndStatus(task.getPlanPhase().getId());
    }

    @Override
    public TaskStatus calculateTaskStatus(PlanTask task) {

        LocalDate today = LocalDate.now();

        if (task.getExecutions() != null && !task.getExecutions().isEmpty()) {
            today = task.getExecutions()
                    .stream()
                    .map(TaskExecution::getCreatedTime)
                    .max(LocalDateTime::compareTo)
                    .map(LocalDateTime::toLocalDate)
                    .orElse(LocalDate.now());
        }

        double progress = task.getProgress() == null ? 0 : task.getProgress();

        if (progress == 0) return TaskStatus.NOT_STARTED;

        if (progress >= 1) {
            return today.isAfter(task.getDueDate())
                    ? TaskStatus.DONE_LATE
                    : TaskStatus.DONE;
        }

        if (today.isAfter(task.getDueDate())) {
            return TaskStatus.DELAYED;
        }

        return TaskStatus.IN_PROGRESS;
    }
}
