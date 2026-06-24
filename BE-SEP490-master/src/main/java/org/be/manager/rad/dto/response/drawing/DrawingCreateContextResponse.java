package org.be.manager.rad.dto.response.drawing;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.plan.dto.response.plan.PlanSummaryDto;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class DrawingCreateContextResponse {
    private List<PlanSummaryDto> designPlans;
}
