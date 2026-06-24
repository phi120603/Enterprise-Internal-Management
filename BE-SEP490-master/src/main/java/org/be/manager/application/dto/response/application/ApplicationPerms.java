package org.be.manager.application.dto.response.application;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationPerms {
    private boolean viewProposalDetail;
    private boolean viewRecordDetail;
    private boolean viewSoftGrnDetail;
    private boolean viewQcDetail;
    private boolean viewReplacementOrderDetail;
    private boolean viewHardGrnDetail;
    private boolean viewOutboundNoteDetail;

    private boolean enableCanUserApproveFilterAtStart;
    private boolean enableCreateByFilterAtStart;
}
