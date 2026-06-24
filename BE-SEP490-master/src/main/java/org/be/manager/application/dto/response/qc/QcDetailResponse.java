package org.be.manager.application.dto.response.qc;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QcDetailResponse {
    private QcDetailDto qc;
    private int currentStep;
    private boolean needReview;

    private QcDetailPerms perms;
}
