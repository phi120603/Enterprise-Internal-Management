package org.be.manager.application.dto.response.hardgrn;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class HardGrnDetailResponse {
    private HardGrnDetailDto hardGrn;
    private int currentStep;
    private boolean needReview;

    private HardGrnDetailPerms perms;
}
