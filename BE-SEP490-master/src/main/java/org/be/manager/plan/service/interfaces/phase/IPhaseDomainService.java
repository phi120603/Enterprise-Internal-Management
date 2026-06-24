package org.be.manager.plan.service.interfaces.phase;

import org.be.manager.plan.dto.request.phase.CreatePlanPhaseRequest;
import org.be.manager.plan.dto.request.phase.UpdatePlanPhaseRequest;
import org.be.manager.plan.dto.response.phase.PhaseDetailDto;
import org.be.manager.plan.dto.response.phase.PhaseTableDto;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IPhaseDomainService {

    List<PhaseTableDto> getPhasesByPlan(UUID planId);

    PhaseDetailDto getPhaseDetail(UUID phaseId);

    CreateUpdateResponse createPhase(CreatePlanPhaseRequest request);

    CreateUpdateResponse updatePhase(UUID phaseId, UpdatePlanPhaseRequest request);

    void updatePhaseProgressAndStatus(UUID phaseId);
}
