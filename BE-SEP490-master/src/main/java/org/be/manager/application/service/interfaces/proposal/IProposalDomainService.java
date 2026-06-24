package org.be.manager.application.service.interfaces.proposal;

import org.be.manager.application.dto.request.proposal.CreateProposalRequest;
import org.be.manager.application.dto.response.proposal.ProposalDetailDto;
import org.be.manager.application.dto.response.proposal.ProposalTableDto;
import org.be.manager.entity.Proposal;
import org.be.manager.shared.dto.response.CreateUpdateResponse;

import java.util.List;
import java.util.UUID;

public interface IProposalDomainService {

    List<ProposalTableDto> allProposal();

    CreateUpdateResponse createProposal(CreateProposalRequest proposalRequest);

    Proposal createProposalEntity(CreateProposalRequest request);

    ProposalDetailDto viewDetailProposal(UUID id);

    ProposalDetailDto viewDetailProposalByApplicationId(UUID id);

    void updateAndResubmitProposal(UUID proposalId, String title, String proposalDescription);

    CreateUpdateResponse approveProposal(UUID proposalId, String comment);

    CreateUpdateResponse rejectProposal(UUID proposalId, String comment);
}
