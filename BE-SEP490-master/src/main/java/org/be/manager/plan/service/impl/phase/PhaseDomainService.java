package org.be.manager.plan.service.impl.phase;

import lombok.RequiredArgsConstructor;
import jakarta.transaction.Transactional;
import org.be.manager.entity.DepartmentUserRole;
import org.be.manager.entity.PlanPhase;
import org.be.manager.entity.ProductivityConfig;
import org.be.manager.entity.TaskAssignee;
import org.be.manager.enums.PermissionKey;
import org.be.manager.enums.PhaseStatus;
import org.be.manager.perm.service.impl.PermService;
import org.be.manager.plan.dto.request.phase.CreatePlanPhaseRequest;
import org.be.manager.plan.dto.request.phase.UpdatePlanPhaseRequest;
import org.be.manager.plan.dto.response.execution.ExecutionResponse;
import org.be.manager.plan.dto.response.phase.PhaseDetailDto;
import org.be.manager.plan.dto.response.phase.PhaseTableDto;
import org.be.manager.plan.dto.response.productivity.ProductivityResponse;
import org.be.manager.plan.dto.response.task.TaskResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.be.manager.shared.dto.response.UserResponse;
import org.be.manager.plan.repository.PlanPhaseRepository;
import org.be.manager.plan.repository.PlanRepository;
import org.be.manager.plan.service.EVMCalculating;
import org.be.manager.plan.service.interfaces.execution.IExecutionPermService;
import org.be.manager.plan.service.interfaces.phase.IPhaseDomainService;
import org.be.manager.exception.AppException;
import org.be.manager.plan.exception.PlanErrorCode;
import org.be.manager.plan.service.interfaces.plan.IPlanDomainService;
import org.be.manager.util.AuthenticationUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PhaseDomainService implements IPhaseDomainService {

    @Autowired
    private PlanPhaseRepository planPhaseRepository;

    @Autowired
    private PlanRepository planRepository;

    @Autowired
    private EVMCalculating evmCalculating;

    @Autowired
    private IPlanDomainService planDomainService;

    @Autowired
    private IExecutionPermService executionPermService;

    @Autowired
    private PermService permService;

    @Override
    @Transactional
    public List<PhaseTableDto> getPhasesByPlan(UUID planId) {
        return planPhaseRepository.findByPlan_Id(planId).stream().map(this::toPhaseDto).toList();
    }

    @Override
    public PhaseDetailDto getPhaseDetail(UUID phaseId) {

        PlanPhase phase = planPhaseRepository.findByIdWithTasksAndProductivity(phaseId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PHASE_NOT_FOUND, "Phase không tồn tại"));

        DepartmentUserRole primaryRole = permService.getPrimaryRole();
        UUID currentUserId = AuthenticationUtil.getCurrentUserId();
        boolean canCreateExecutionPerm = permService.hasPermission(primaryRole, PermissionKey.PERM_PLANNING_EXECUTION_CREATE);
        boolean canCreateExecutionWithoutAssigneePerm = permService.hasPermission(
            primaryRole,
            PermissionKey.PERM_PLANNING_EXECUTION_CREATE_WITHOUT_ASSIGNEE
        );

        List<TaskResponse> taskResponses = phase.getTasks().stream().map(task -> {

            TaskResponse taskRes = new TaskResponse();
            taskRes.setId(task.getId());
            taskRes.setPhaseId(task.getPlanPhase() != null ? task.getPlanPhase().getId() : null);
            taskRes.setTaskName(task.getTaskName());
            taskRes.setTaskType(task.getTaskType());
            taskRes.setTaskStatus(task.getTaskStatus());
            taskRes.setCreatedTime(task.getCreatedTime());
            taskRes.setStartDate(task.getStartDate());
            taskRes.setDueDate(task.getDueDate());
            taskRes.setNote(task.getNote());

            taskRes.setPlannedValue(task.getPlannedValue());
            taskRes.setPlannedQuantity(task.getPlannedQuantity());
            taskRes.setProductivitySnapshot(task.getProductivitySnapshot());
            taskRes.setWorkingHoursSnapshot(task.getWorkingHoursSnapshot());
            taskRes.setProgress(task.getProgress());
            taskRes.setEv(task.getEv());

            List<TaskAssignee> taskAssignees = task.getTaskAssignees();
            if (taskAssignees != null) {
                List<UserResponse> assigneeResponse = new ArrayList<>();

                for (TaskAssignee taskAssignee : taskAssignees) {
                    if (taskAssignee != null && taskAssignee.getAssignee() != null) {
                        UserResponse userResponse = new UserResponse();

                        userResponse.setUserId(taskAssignee.getAssignee().getId());
                        userResponse.setFullName(taskAssignee.getAssignee().getFullName());

                        assigneeResponse.add(userResponse);
                    }
                }

                taskRes.setAssignees(assigneeResponse);
            }

                boolean isCurrentUserAssignee = currentUserId != null
                    && taskAssignees != null
                    && taskAssignees.stream().anyMatch(taskAssignee ->
                    taskAssignee != null
                        && taskAssignee.getAssignee() != null
                        && currentUserId.equals(taskAssignee.getAssignee().getId())
                );
                taskRes.setCanCreateExecution(
                    canCreateExecutionPerm
                        && (canCreateExecutionWithoutAssigneePerm || isCurrentUserAssignee)
                        && executionPermService.canCreateExecution(task.getId())
                );

            ProductivityConfig config = task.getProductivityConfig();
            if (config != null) {
                ProductivityResponse productivityResponse = new ProductivityResponse();

                productivityResponse.setId(config.getId());
                productivityResponse.setProductivity(config.getProductivity());
                productivityResponse.setUnit(config.getUnit());
                productivityResponse.setWorkingHoursPerDay(config.getWorkingHoursPerDay());

                taskRes.setProductivityConfig(productivityResponse);
            }

            List<ExecutionResponse> executions = task.getExecutions().stream().map(ex -> {

                ExecutionResponse exRes = new ExecutionResponse();
                exRes.setId(ex.getId());
                exRes.setTaskId(ex.getTask() != null ? ex.getTask().getId() : null);
                exRes.setExecutionName(ex.getExecutionName());

                exRes.setCreatedTime(ex.getCreatedTime());
                exRes.setStartDate(ex.getStartDate());
                exRes.setDueDate(ex.getDueDate());
                exRes.setProgress(ex.getProgress());
                exRes.setNote(ex.getNote());

                if (ex.getAssignee() != null) {
                    UserResponse userResponse = new UserResponse();

                    userResponse.setUserId(ex.getAssignee().getId());
                    userResponse.setFullName(ex.getAssignee().getFullName());

                    exRes.setAssignee(userResponse);
                }

                return exRes;

            }).toList();

            taskRes.setExecutions(executions);

            return taskRes;

        }).toList();

        PhaseDetailDto response = new PhaseDetailDto();
        response.setId(phase.getId());
        response.setPhaseName(phase.getPhaseName());
        response.setCreatedTime(phase.getCreatedTime());
        response.setStartDate(phase.getStartDate());
        response.setDueDate(phase.getDueDate());
        response.setProgress(phase.getProgress());
        response.setPhaseStatus(phase.getPhaseStatus());
        response.setTasks(taskResponses);

        return response;
    }

    @Override
    @Transactional
    public CreateUpdateResponse createPhase(CreatePlanPhaseRequest req) {
        org.be.manager.entity.Plan plan = planRepository.findById(req.getPlanId())
                .orElseThrow(() -> new AppException(PlanErrorCode.PLAN_NOT_FOUND, "Không tìm thấy Plan"));

        if (req.getStartDate().isAfter(req.getDueDate())) {
            throw new AppException(PlanErrorCode.PHASE_INVALID_DATE_RANGE, "Start date phải <= end date");
        }
        if (req.getStartDate().isBefore(plan.getStartDate()) || req.getDueDate().isAfter(plan.getDueDate())) {
            throw new AppException(PlanErrorCode.PHASE_OUT_OF_PLAN_RANGE, "Phase phải nằm trong khoảng thời gian của Plan");
        }

        PlanPhase phase = new PlanPhase();
        phase.setPhaseName(req.getPhaseName());
        phase.setStartDate(req.getStartDate());
        phase.setDueDate(req.getDueDate());
        phase.setCreatedTime(LocalDateTime.now());
        phase.setPhaseStatus(PhaseStatus.NOT_STARTED);
        phase.setPlan(plan);

        planDomainService.updatePlanProgressAndStatus(req.getPlanId());

        return new CreateUpdateResponse(planPhaseRepository.save(phase).getId());
    }

    @Override
    @Transactional
    public CreateUpdateResponse updatePhase(UUID phaseId, UpdatePlanPhaseRequest req) {
        PlanPhase phase = planPhaseRepository.findById(phaseId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PHASE_NOT_FOUND, "Không tìm thấy Phase"));
        org.be.manager.entity.Plan plan = phase.getPlan();

        if (req.getStartDate().isAfter(req.getDueDate())) {
            throw new AppException(PlanErrorCode.PHASE_INVALID_DATE_RANGE, "Start date phải <= end date");
        }
        if (req.getStartDate().isBefore(plan.getStartDate()) || req.getDueDate().isAfter(plan.getDueDate())) {
            throw new AppException(PlanErrorCode.PHASE_OUT_OF_PLAN_RANGE, "Phase phải nằm trong khoảng thời gian của Plan");
        }

        phase.setPhaseName(req.getPhaseName());
        phase.setStartDate(req.getStartDate());
        phase.setDueDate(req.getDueDate());

        planDomainService.updatePlanProgressAndStatus(plan.getId());

        planPhaseRepository.save(phase);
        return new CreateUpdateResponse(phase.getId());
    }

    private PhaseTableDto toPhaseDto(PlanPhase phase) {
        return new PhaseTableDto(
                phase.getId(),
                phase.getPlan() != null ? phase.getPlan().getId() : null,
                phase.getPhaseName(),
                phase.getCreatedTime(),
                phase.getStartDate(),
                phase.getDueDate(),
                phase.getProgress(),
                phase.getPhaseStatus()
        );
    }

    @Override
    @Transactional
    public void updatePhaseProgressAndStatus(UUID phaseId) {
        PlanPhase phase = planPhaseRepository.findById(phaseId)
                .orElseThrow(() -> new AppException(PlanErrorCode.PHASE_NOT_FOUND, "Phase không tồn tại"));

        double progress = evmCalculating.phaseProgress(phase);
        phase.setProgress(progress);

        PhaseStatus phaseStatus;
        if (progress == 0) {
            phaseStatus = PhaseStatus.NOT_STARTED;
        } else if (progress >= 1) {
            phaseStatus = PhaseStatus.DONE;
        } else {
            phaseStatus = PhaseStatus.IN_PROGRESS;
        }
        phase.setPhaseStatus(phaseStatus);

        planDomainService.updatePlanProgressAndStatus(phase.getPlan().getId());
    }
}
