package org.be.manager.application.service.interfaces.proposal;

import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.proposal.ProposalDetailResponse;
import org.be.manager.application.dto.response.proposal.ProposalTableResponse;
import org.be.manager.entity.Proposal;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.UUID;

public interface IProposalService {

    ProposalTableResponse allProposal();

    CreateUpdateResponse createProposal(CreateProposalRequest proposalRequest);

    Proposal createProposalEntity(CreateProposalRequest request);

    ProposalDetailResponse viewDetailProposal(UUID id);

    ProposalDetailResponse viewDetailProposalByApplicationId(UUID id);

    void updateAndResubmitProposal(UUID proposalId, String title, String proposalDescription);

    CreateUpdateResponse approveProposal(UUID proposalId, String comment);

    CreateUpdateResponse rejectProposal(UUID proposalId, String comment);
}
