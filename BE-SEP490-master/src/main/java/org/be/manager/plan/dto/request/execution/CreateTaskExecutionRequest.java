package org.be.manager.plan.dto.request.execution;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreateTaskExecutionRequest {
    private UUID taskId;
    private String executionName;
    private Double progress;
    private LocalDate startDate;
    private LocalDate dueDate;
    private String note;
}
