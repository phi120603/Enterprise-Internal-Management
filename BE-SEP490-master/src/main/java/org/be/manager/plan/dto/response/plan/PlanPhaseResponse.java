package org.be.manager.plan.dto.response.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PhaseStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanPhaseResponse {
    private UUID id;
    private String phaseName;
    private PhaseStatus phaseStatus;
    private LocalDateTime createdTime;
    private LocalDate startDate;
    private LocalDate dueDate;
    private Double progress;

    private int taskCount;
}