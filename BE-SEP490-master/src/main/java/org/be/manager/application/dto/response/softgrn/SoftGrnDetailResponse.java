package org.be.manager.application.dto.response.softgrn;

import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SoftGrnDetailResponse {
    private SoftGrnDetailDto softGrn;
    private int currentStep;
    private boolean needReview;

    private TechnicalSketchDetailResponse sketch;

    private SoftGrnDetailPerms perms;
}
