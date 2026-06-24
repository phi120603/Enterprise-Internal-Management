package org.be.manager.plan.service.interfaces.phase;

import org.be.manager.plan.dto.response.phase.PhaseDetailPerms;

import java.util.UUID;

public interface IPhasePermService {

    void checkPhaseView(UUID phaseId);

    void checkPhaseCreate(UUID planId);

    void checkPhaseUpdate(UUID phaseId);

    /**
     * Check if phase can be created in the given plan.
     * Returns false if plan is completed/done
     */
    boolean canCreatePhase(UUID planId);

    /**
     * Check if phase can be updated.
     * TODO: Add check for phase completion status once fully implemented
     */
    boolean canUpdatePhase(UUID phaseId);

    /**
     * Build permission flags for phase detail view, including state-aware checks
     */
    PhaseDetailPerms buildPhaseDetailPerms(UUID phaseId);
}
