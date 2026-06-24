package org.be.manager.plan.service.impl.phase;

import lombok.RequiredArgsConstructor;
import org.be.manager.plan.dto.request.phase.CreatePlanPhaseRequest;
import org.be.manager.plan.dto.request.phase.UpdatePlanPhaseRequest;
import org.be.manager.plan.dto.response.phase.PhaseTableResponse;
import org.be.manager.plan.dto.response.phase.PhaseDetailResponse;
import org.be.manager.plan.service.interfaces.phase.IPhaseDomainService;
import org.be.manager.plan.service.interfaces.phase.IPhasePermService;
import org.be.manager.plan.service.interfaces.phase.IPhaseService;
import org.be.manager.shared.dto.response.CreateUpdateResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PhaseService implements IPhaseService {

    @Autowired
    private final IPhaseDomainService phaseDomainService;

    @Autowired
    private final IPhasePermService phasePermService;

    @Override
    public PhaseTableResponse getPhasesByPlan(UUID planId) {
        phasePermService.checkPhaseView(planId);
        return new PhaseTableResponse(
                phaseDomainService.getPhasesByPlan(planId)
        );
    }

    @Override
    public PhaseDetailResponse getPhaseDetail(UUID phaseId) {
        phasePermService.checkPhaseView(phaseId);
        return new PhaseDetailResponse(
                phaseDomainService.getPhaseDetail(phaseId),
                phasePermService.buildPhaseDetailPerms(phaseId)
        );
    }

    @Override
    public CreateUpdateResponse createPhase(CreatePlanPhaseRequest request) {
        phasePermService.checkPhaseCreate(request.getPlanId());
        return phaseDomainService.createPhase(request);
    }

    @Override
    public CreateUpdateResponse updatePhase(UUID phaseId, UpdatePlanPhaseRequest request) {
        phasePermService.checkPhaseUpdate(phaseId);
        return phaseDomainService.updatePhase(phaseId, request);
    }
}
