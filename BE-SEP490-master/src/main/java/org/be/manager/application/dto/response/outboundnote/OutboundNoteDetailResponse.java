package org.be.manager.application.dto.response.outboundnote;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OutboundNoteDetailResponse {
    private OutboundNoteDetailDto outboundNote;
    private int currentStep;
    private boolean needReview;

    private TechnicalSketchDetailResponse sketch;

    private OutboundNoteDetailPerms perms;
}
