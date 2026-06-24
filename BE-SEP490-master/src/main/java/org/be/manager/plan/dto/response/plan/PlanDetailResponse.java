package org.be.manager.plan.dto.response.plan;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PlanDetailResponse {
    private PlanDetailDto plan;
    private PlanDetailPerms perms;
}
