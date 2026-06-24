package org.be.manager.application.service.interfaces.proposal;

import org.be.manager.application.dto.response.proposal.ProposalDetailPerms;
import org.be.manager.application.dto.response.proposal.ProposalTablePerms;

import java.util.UUID;

public interface IProposalPermService {

    void checkList();

    void checkCreate();

    void checkViewDetail(UUID proposalId);

    void checkViewDetailByApplicationId(UUID applicationId);

    void checkUpdateAndResubmit(UUID proposalId);

    void checkApprove(UUID proposalId);

    void checkReject(UUID proposalId);

    ProposalTablePerms buildProposalTablePerms();

    ProposalDetailPerms buildProposalDetailPerms(int currentStep);
}
