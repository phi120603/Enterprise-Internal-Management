package org.be.manager.plan.dto.request.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.enums.PlanType;

import java.time.LocalDate;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class CreatePlanRequest {
    private String planName;
    private String planDescription;
    private LocalDate startDate;
    private LocalDate dueDate;
    private Integer budget;
    private PlanType planType;
    private UUID designPlanId;
    private UUID projectId;
}
