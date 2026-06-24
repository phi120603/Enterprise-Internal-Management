package org.be.manager.plan.dto.request.task;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdatePlanTaskRequest {
    private String taskName;
    private LocalDate startDate;
    private LocalDate dueDate;
    private String note;

    private Double plannedValue;
    private Double plannedQuantity;
    private List<UUID> assignees;
}
