package org.be.manager.plan.dto.response.execution;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.shared.dto.response.UserResponse;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;
@NoArgsConstructor
@AllArgsConstructor
@Data
public class ExecutionResponse {
    private UUID id;
    private UUID taskId;
    private String executionName;
    private String note;

    private Double progress;

    private LocalDateTime createdTime;
    private LocalDate startDate;
    private LocalDate dueDate;

    private UserResponse assignee;
}
