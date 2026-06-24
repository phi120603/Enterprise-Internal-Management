package org.be.manager.plan.service.interfaces.phase;

import org.be.manager.plan.dto.request.phase.CreatePlanPhaseRequest;
import org.be.manager.plan.dto.request.phase.UpdatePlanPhaseRequest;
import org.be.manager.plan.dto.response.phase.PhaseDetailResponse;
import org.be.manager.plan.dto.response.phase.PhaseTableResponse;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IPhaseService {

    PhaseTableResponse getPhasesByPlan(UUID planId);

    PhaseDetailResponse getPhaseDetail(UUID phaseId);

    CreateUpdateResponse createPhase(CreatePlanPhaseRequest request);

    CreateUpdateResponse updatePhase(UUID phaseId, UpdatePlanPhaseRequest request);
}
