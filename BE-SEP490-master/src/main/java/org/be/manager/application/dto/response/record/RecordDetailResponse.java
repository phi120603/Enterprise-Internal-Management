package org.be.manager.application.dto.response.record;

import org.be.manager.rad.dto.response.sketch.TechnicalSketchDetailResponse;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RecordDetailResponse {
    private RecordDetailDto record;
    private int currentStep;
    private boolean needReview;

    private TechnicalSketchDetailResponse sketch;

    private RecordDetailPerms perms;
}
