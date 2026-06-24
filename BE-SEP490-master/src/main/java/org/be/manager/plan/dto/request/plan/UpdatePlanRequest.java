package org.be.manager.plan.dto.request.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdatePlanRequest {
    private String planName;
    private String planDescription;
    private LocalDate startDate;
    private LocalDate dueDate;
    private Integer budget;
}
