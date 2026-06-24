package org.be.manager.application.dto.response.proposal;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.rad.dto.response.draft.DraftDetailResponse;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProposalDetailResponse {
    private ProposalDetailDto proposal;
    private int currentStep;
    private boolean needReview;

    private DraftDetailResponse draft;
    private TechnicalSketchDetailResponse sketch;

    private ProposalDetailPerms perms;
}
