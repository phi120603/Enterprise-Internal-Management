package org.be.manager.plan.dto.request.phase;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreatePlanPhaseRequest {
    private UUID planId;
    private String phaseName;
    private LocalDate startDate;
    private LocalDate dueDate;
}
