package org.be.manager.application.dto.response.replacementorder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ReplacementOrderDetailResponse {
    private ReplacementOrderDetailDto replacementOrder;
    private int currentStep;
    private boolean needReview;

    private ReplacementOrderDetailPerms perms;
}
