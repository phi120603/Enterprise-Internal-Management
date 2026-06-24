package org.be.manager.plan.dto.response.task;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.TaskStatus;
import org.be.manager.enums.TaskType;
import org.be.manager.plan.dto.response.execution.ExecutionResponse;
import org.be.manager.plan.dto.response.productivity.ProductivityResponse;
import org.be.manager.shared.dto.response.UserResponse;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class TaskResponse {
    private UUID id;
    private UUID phaseId;
    private String taskName;
    private String note;
    private TaskType taskType;
    private TaskStatus taskStatus;

    private LocalDateTime createdTime;
    private LocalDate startDate;
    private LocalDate dueDate;

    private Double plannedValue;
    private Double plannedQuantity;
    private Double productivitySnapshot;
    private Double workingHoursSnapshot;

    private Double progress;
    private Double ev;

    private ProductivityResponse productivityConfig;
    private List<ExecutionResponse> executions;
    private List<UserResponse> assignees;

    private boolean canCreateExecution;
}