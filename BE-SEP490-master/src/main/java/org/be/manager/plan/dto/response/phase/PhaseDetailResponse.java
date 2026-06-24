package org.be.manager.plan.dto.response.phase;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PhaseDetailResponse {
    private PhaseDetailDto phase;
    private PhaseDetailPerms perms;
}