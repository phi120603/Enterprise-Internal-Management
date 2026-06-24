package org.be.manager.plan.dto.response.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanUpdateContextResponse {
    private PlanDetailDto plan;
}