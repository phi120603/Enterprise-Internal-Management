package org.be.manager.application.dto.response.proposal;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProposalTablePerms {
    private boolean canViewDetail;

    private boolean enableCanUserApproveFilterAtStart;
    private boolean enableCreateByFilterAtStart;
}
