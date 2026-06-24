package org.be.manager.plan.dto.request.productivity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UpdateProductivityRequest {
    private Double productivity;
    private String unit;
    private Double workingHoursPerDay;
}
