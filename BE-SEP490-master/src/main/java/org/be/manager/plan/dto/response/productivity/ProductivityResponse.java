package org.be.manager.plan.dto.response.productivity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class ProductivityResponse {
    private UUID id;
    private Double productivity;
    private String unit;
    private Double workingHoursPerDay;
}
