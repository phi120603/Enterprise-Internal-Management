package org.be.manager.plan.dto.request.task;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.TaskType;
import org.be.manager.plan.dto.request.productivity.CreateProductivityRequest;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreatePlanTaskRequest {
    private UUID phaseId;
    private String taskName;
    private LocalDate startDate;
    private LocalDate dueDate;
    private String note;

    private TaskType taskType;
    private Double plannedValue;
    private Double plannedQuantity;

    private CreateProductivityRequest productivityConfig;
    private List<UUID> assignees;
}
