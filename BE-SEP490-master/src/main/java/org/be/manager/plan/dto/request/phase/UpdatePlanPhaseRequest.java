package org.be.manager.plan.dto.request.phase;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdatePlanPhaseRequest {
    private String phaseName;
    private LocalDate startDate;
    private LocalDate dueDate;
}
