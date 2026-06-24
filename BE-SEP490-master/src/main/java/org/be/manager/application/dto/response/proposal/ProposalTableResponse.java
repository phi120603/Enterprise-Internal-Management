package org.be.manager.application.dto.response.proposal;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProposalTableResponse {
    private List<ProposalTableDto> proposalList;
    private ProposalTablePerms perms;
}
