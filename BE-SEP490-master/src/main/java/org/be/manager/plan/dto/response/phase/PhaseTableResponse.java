package org.be.manager.plan.dto.response.phase;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class PhaseTableResponse {
    private List<PhaseTableDto> phaseList;
}
